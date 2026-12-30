import "dotenv/config";
import { config as loadDotenv } from "dotenv";
import express, { type Request, Response, NextFunction } from "express";
import helmet from "helmet";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import fs from "fs";
import path from "path";
import { registerRoutes } from "./routes";
import { seedArticleBatch } from "./articles";
import { seedAccounts } from "./seed-accounts";
import { seedMenuIfEmpty } from "./menu-seed";
import { isDatabaseError } from "./api-error";
import { seedWhatsOnIfEmpty } from "./whats-on-seed";
import { setupVite, serveStatic, log } from "./vite";
import { isDevelopment, isProduction } from "./env";
import { ensureSchema, isDatabaseHealthy, pool } from "./db";
import multer from "multer";

// Railway inject env vars — .env hanya untuk development lokal
if (isDevelopment()) {
  loadDotenv();
}

const app = express();
app.set("env", isProduction() ? "production" : "development");

// Enable trust proxy for accurate IP detection (important for rate limiting)
app.set('trust proxy', 1);

// Upload lama (disk) — upload baru disimpan di DB via /api/files/:id
const uploadsRoot = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsRoot)) {
  fs.mkdirSync(uploadsRoot, { recursive: true });
}
app.use(
  "/uploads",
  express.static(uploadsRoot, {
    fallthrough: false,
    index: false,
  }),
  (_req, res) => {
    res.status(404).type("text/plain").send("File tidak ditemukan");
  },
);

app.use(
  helmet({
    // Vite dev butuh eval/websocket, jadi CSP hanya aktif di production
    contentSecurityPolicy: isProduction()
      ? {
          directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            fontSrc: ["'self'", "data:"],
            imgSrc: ["'self'", "data:", "blob:", "https:"],
            connectSrc: ["'self'"],
            frameSrc: ["'self'", "https://www.google.com", "https://maps.google.com"],
            objectSrc: ["'none'"],
            baseUri: ["'self'"],
            formAction: ["'self'"],
            frameAncestors: ["'self'"],
          },
        }
      : false,
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: false,
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  }),
);

// Upload foto lewat multer; JSON cukup kecil
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false, limit: '1mb' }));

// Session configuration — PostgreSQL in production/dev-with-db, memory in local dev without DB
const PgSession = connectPgSimple(session);

if (!process.env.SESSION_SECRET?.trim()) {
  if (isProduction()) {
    throw new Error(
      "SESSION_SECRET must be set di Railway Variables. Generate: openssl rand -base64 32",
    );
  }
  log("WARNING: Using development session secret. Set SESSION_SECRET for production!");
}

const sessionSecret = process.env.SESSION_SECRET || 'dev-only-insecure-secret';

const sessionStore =
  pool
    ? new PgSession({
        pool,
        createTableIfMissing: true,
      })
    : (() => {
        if (isProduction()) {
          throw new Error("DATABASE_URL must be set in production");
        }
        log("WARNING: DATABASE_URL tidak di-set — session memakai memory store (dev only)");
        return new session.MemoryStore();
      })();

// Hanya untuk API: halaman tetap terbuka walaupun penyimpanan sesi sedang gangguan
app.use(
  "/api",
  session({
    store: sessionStore,
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: isProduction(), // HTTPS only in production
      httpOnly: true, // Prevent XSS attacks
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      sameSite: 'lax', // CSRF protection
    },
    name: 'sessionId', // Don't use default 'connect.sid'
  })
);

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

/** Dipakai untuk memantau database. Healthcheck deploy tetap memakai "/". */
app.get("/api/health", async (_req, res) => {
  const database = await isDatabaseHealthy();
  res.status(database ? 200 : 503).json({ success: database, database });
});

(async () => {
  try {
    await ensureSchema();
  } catch (error) {
    console.error("ensureSchema error:", error);
  }

  const server = await registerRoutes(app);
  await seedAccounts();
  await seedMenuIfEmpty();
  await seedWhatsOnIfEmpty();
  await seedArticleBatch();

  app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) {
      return next(err);
    }

    if (err instanceof multer.MulterError) {
      const message =
        err.code === "LIMIT_FILE_SIZE"
          ? "Ukuran file terlalu besar (maks. 5MB untuk menu/artikel)"
          : `Upload gagal: ${err.message}`;
      return res.status(400).json({ success: false, message });
    }

    if (typeof err?.message === "string" && err.message.startsWith("Hanya file")) {
      return res.status(400).json({ success: false, message: err.message });
    }

    console.error("Unhandled error:", err);
    if (isDatabaseError(err)) {
      return res.status(503).json({
        success: false,
        message: "Server sedang gangguan. Data Anda aman, coba lagi beberapa menit lagi.",
      });
    }
    const status = err.status || err.statusCode || 500;
    res.status(status).json({
      success: false,
      message: status < 500 ? err.message : "Terjadi kesalahan di server. Coba lagi.",
    });
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (isDevelopment()) {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const port = parseInt(process.env.PORT || "3000", 10);
  server.listen(port, "0.0.0.0", () => {
    log(`serving on http://0.0.0.0:${port}`);
  });
})();
