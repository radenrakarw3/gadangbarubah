import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import type { Server } from "http";
import { isProduction } from "./env";
import { renderPageHtml } from "./page-html";

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

export async function setupVite(app: Express, server: Server) {
  if (isProduction()) {
    throw new Error("setupVite tidak boleh dipanggil di production");
  }

  // Load terpisah agar esbuild tidak membundel vite ke dist/index.js (production)
  const viteDevUrl = pathToFileURL(
    path.join(import.meta.dirname, "vite-dev.js"),
  ).href;
  const { setupViteDev } = await import(viteDevUrl);
  await setupViteDev(app, server);
}

export function serveStatic(app: Express) {
  const distPath = path.resolve(import.meta.dirname, "public");

  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  const template = fs.readFileSync(path.resolve(distPath, "index.html"), "utf-8");

  // Nama file di /assets memuat hash, jadi aman di-cache lama
  app.use(
    "/assets",
    express.static(path.join(distPath, "assets"), { immutable: true, maxAge: "1y", index: false }),
    (_req, res) => {
      res.status(404).type("text/plain").send("File tidak ditemukan");
    },
  );
  app.use(express.static(distPath, { index: false, maxAge: "1h" }));

  app.use("/api", (_req, res) => {
    res.status(404).json({ success: false, message: "Endpoint tidak ditemukan" });
  });

  app.use("*", async (req, res) => {
    const { status, html } = await renderPageHtml(template, req.originalUrl.split("?")[0]);
    res.status(status).set("Cache-Control", "no-cache").type("html").send(html);
  });
}
