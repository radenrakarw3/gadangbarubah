import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  loginUserSchema,
  insertUserSchema,
  insertReservationSchema,
  insertCateringInquirySchema,
  updateReservationStatusSchema,
  insertCampaignSchema,
  insertMenuCategorySchema,
  updateMenuCategorySchema,
  insertMenuItemSchema,
  updateMenuItemSchema,
  updateMenuItemStatusSchema,
  insertWhatsOnArticleSchema,
  updateWhatsOnArticleSchema,
  updateWhatsOnArticlePublishSchema,
  updateSiteTextSchema,
  type SiteText,
} from "@shared/schema";
import {
  SITE_TEXT_MAP,
  missingSiteTextPlaceholders,
  siteTextMaxLength,
} from "@shared/site-text-registry";
import {
  isReservationPublicId,
  toPublicReservationStatus,
} from "@shared/public-reservation";
import {
  isCateringPublicId,
  toPublicCateringStatus,
} from "@shared/public-catering";
import { isSiteMediaKey, SITE_MEDIA_CATALOG } from "@shared/site-media";
import rateLimit from "express-rate-limit";
import { honeypot, memberEndpointSecurity } from "./security";
import { dbErrorCode, isDatabaseError, userMessage } from "./api-error";
import { isReservationStatus } from "@shared/reservation-status";
import {
  normalizeAdminRole,
  requireMainAdmin,
  requirePortalAdmin,
} from "./auth-middleware";
import {
  portalLoginDeniedMessage,
  roleAllowedForPortal,
  type AdminPortal,
} from "@shared/admin-portals";
import { CATERING_INQUIRY_STATUSES } from "@shared/catering";
import {
  isValidWhatsApp,
  normalizeWhatsAppInput,
  validateReservationDateTime,
} from "@shared/reservation-utils";
import { menuUpload } from "./menu-upload-middleware";
import { articleUpload } from "./article-upload-middleware";
import { deleteStoredFile, getUploadedFile, saveUploadedFile } from "./file-store";

export async function registerRoutes(app: Express): Promise<Server> {
  app.use(["/api/auth", "/api/admin"], (_req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
  });

  app.get("/api/files/:id", async (req, res) => {
    try {
      if (!/^[0-9a-f-]{36}$/i.test(req.params.id)) {
        return res.status(404).end();
      }
      const file = await getUploadedFile(req.params.id);
      if (!file) {
        return res.status(404).end();
      }
      res.setHeader("Content-Type", file.mimeType);
      res.setHeader("Content-Length", String(file.size));
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.end(file.data);
    } catch (error) {
      console.error("Get uploaded file error:", error);
      res.status(500).end();
    }
  });

  const loginRateLimit = rateLimit({
    // Yang dihitung hanya login gagal, supaya kasir di satu wifi tidak saling mengunci
    skipSuccessfulRequests: true,
    windowMs: 15 * 60 * 1000,
    limit: 5,
    message: {
      success: false,
      message: "Terlalu banyak percobaan login. Coba lagi dalam 15 menit.",
    },
    standardHeaders: true,
    legacyHeaders: false,
  });

  const reservationRateLimit = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 10,
    message: {
      success: false,
      message: "Terlalu banyak permintaan reservasi. Coba lagi nanti.",
    },
    standardHeaders: true,
    legacyHeaders: false,
  });

  const cateringInquiryRateLimit = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 10,
    message: {
      success: false,
      message: "Terlalu banyak permintaan catering. Coba lagi nanti.",
    },
    standardHeaders: true,
    legacyHeaders: false,
  });

  const reservationStatusRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 60,
    message: {
      success: false,
      message: "Terlalu banyak pengecekan status. Coba lagi nanti.",
    },
    standardHeaders: true,
    legacyHeaders: false,
  });

  app.post("/api/auth/login", loginRateLimit, async (req, res) => {
    try {
      const validatedData = loginUserSchema.parse(req.body);
      const result = await storage.loginUser(validatedData.username, validatedData.password);

      if (!result) {
        return res.status(401).json({
          success: false,
          message: "Username atau password salah",
        });
      }

      if (result.error) {
        return res.status(401).json({
          success: false,
          message: result.error,
          locked: result.locked,
          lockTimeRemaining: result.lockTimeRemaining,
          attemptsRemaining: result.attemptsRemaining,
        });
      }

      // Halaman yang boleh dibuka ditentukan oleh akunnya; portal hanya dikirim oleh versi lama.
      const portal = validatedData.portal as AdminPortal | undefined;
      const userRole = normalizeAdminRole(result.user.role);
      if (!userRole || (portal && !roleAllowedForPortal(userRole, portal))) {
        return res.status(401).json({
          success: false,
          message: portal ? portalLoginDeniedMessage(portal) : "Akun ini tidak punya akses admin.",
        });
      }

      req.session.regenerate((err) => {
        if (err) {
          return res.status(500).json({ success: false, message: "Gagal membuat session" });
        }

        req.session.userId = result.user.id;
        req.session.username = result.user.username;
        req.session.role = userRole;

        req.session.save((saveErr) => {
          if (saveErr) {
            return res.status(500).json({ success: false, message: "Gagal menyimpan session" });
          }

          res.json({
            success: true,
            message: "Login berhasil!",
            user: {
              id: result.user.id,
              username: result.user.username,
              role: userRole,
            },
          });
        });
      });
    } catch (error: any) {
      console.error("User login error:", error);
      if (isDatabaseError(error)) {
        return res.status(503).json({
          success: false,
          message: "Server sedang gangguan, bukan salah password. Coba lagi beberapa saat lagi.",
        });
      }
      res.status(400).json({
        success: false,
        message: error.errors ? "Data tidak valid" : "Gagal login",
      });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ success: false, message: "Gagal logout" });
      }
      res.clearCookie("sessionId");
      res.json({ success: true, message: "Logout berhasil" });
    });
  });

  app.get("/api/auth/session", async (req, res) => {
    const role = normalizeAdminRole(req.session.role);
    if (req.session.userId && role) {
      return res.json({
        success: true,
        authenticated: true,
        role,
        user: {
          id: req.session.userId,
          username: req.session.username,
          role,
        },
      });
    }

    res.json({ success: true, authenticated: false });
  });

  app.post("/api/reservations", reservationRateLimit, honeypot, async (req, res) => {
    try {
      const validated = insertReservationSchema.parse({
        ...req.body,
        noWhatsApp: normalizeWhatsAppInput(String(req.body.noWhatsApp ?? "")),
        jumlahTamu: Number(req.body.jumlahTamu),
      });

      const dateTimeError = validateReservationDateTime(
        validated.tanggalReservasi,
        validated.waktuReservasi,
      );
      if (dateTimeError) {
        return res.status(400).json({ success: false, message: dateTimeError });
      }

      if (!isValidWhatsApp(validated.noWhatsApp)) {
        return res.status(400).json({
          success: false,
          message: "Nomor WhatsApp tidak valid. Gunakan format 08xxxxxxxxxx",
        });
      }

      const reservation = await storage.createReservation(validated);

      res.json({
        success: true,
        message: "Permintaan reservasi berhasil dikirim. Tim kami akan menghubungi Anda via WhatsApp.",
        data: reservation,
      });
    } catch (error: any) {
      console.error("Create reservation error:", error);
      if (isDatabaseError(error)) {
        return res.status(503).json({
          success: false,
          message: "Reservasi online sedang terganggu dan belum tersimpan. Silakan reservasi lewat WhatsApp: Cikarang 0895-0976-6739 atau Bintaro 0859-2073-1919.",
        });
      }
      res.status(400).json({
        success: false,
        message: userMessage(error, "Gagal membuat reservasi"),
      });
    }
  });

  app.get("/api/reservations/:id/status", reservationStatusRateLimit, async (req, res) => {
    try {
      const { id } = req.params;
      if (!isReservationPublicId(id)) {
        return res.status(400).json({ success: false, message: "ID reservasi tidak valid" });
      }

      const reservation = await storage.getReservationById(id);
      if (!reservation) {
        return res.status(404).json({ success: false, message: "Reservasi tidak ditemukan" });
      }

      const payload = toPublicReservationStatus(reservation);
      if (!payload) {
        return res.status(500).json({ success: false, message: "Status reservasi tidak valid" });
      }

      res.json({ success: true, data: payload });
    } catch (error) {
      console.error("Get public reservation status error:", error);
      res.status(500).json({ success: false, message: "Gagal mengambil status reservasi" });
    }
  });

  app.post("/api/catering-inquiries", cateringInquiryRateLimit, honeypot, async (req, res) => {
    try {
      const validated = insertCateringInquirySchema.parse(req.body);
      const telepon = normalizeWhatsAppInput(validated.telepon);

      if (!isValidWhatsApp(telepon)) {
        return res.status(400).json({
          success: false,
          message: "Nomor WhatsApp tidak valid. Gunakan format 08xxxxxxxxxx",
        });
      }

      const inquiry = await storage.createCateringInquiry({
        nama: validated.nama.trim(),
        noWhatsApp: telepon,
        tanggalEvent: validated.tanggalEvent.trim(),
        eventDetail: validated.eventDetail.trim(),
        lokasiEvent: validated.lokasiEvent.trim(),
        tipeLayanan: validated.tipe,
        pax: validated.pax,
        source: validated.source,
      });

      res.json({
        success: true,
        message: "Permintaan catering berhasil dikirim. Tim kami akan menghubungi Anda.",
        data: { id: inquiry.id, shortId: inquiry.id.slice(0, 8) },
      });
    } catch (error: any) {
      console.error("Create catering inquiry error:", error);
      if (isDatabaseError(error)) {
        return res.status(503).json({
          success: false,
          message: "Formulir sedang terganggu dan permintaan Anda belum tersimpan. Silakan hubungi WhatsApp 0896-0103-9424.",
        });
      }
      res.status(400).json({
        success: false,
        message: userMessage(error, "Gagal mengirim inquiry catering"),
      });
    }
  });

  app.get("/api/admin/catering-inquiries", requireMainAdmin, memberEndpointSecurity, async (_req, res) => {
    try {
      const data = await storage.getCateringInquiries();
      res.json({ success: true, data });
    } catch (error) {
      console.error("Get catering inquiries error:", error);
      res.status(500).json({ success: false, message: "Gagal mengambil data inquiry catering" });
    }
  });

  app.patch(
    "/api/admin/catering-inquiries/:id/status",
    requireMainAdmin,
    memberEndpointSecurity,
    async (req, res) => {
      try {
        const status = req.body?.status;
        if (!CATERING_INQUIRY_STATUSES.includes(status)) {
          return res.status(400).json({ success: false, message: "Status tidak valid" });
        }
        const data = await storage.updateCateringInquiryStatus(req.params.id, status);
        res.json({ success: true, message: "Status permintaan diperbarui", data });
      } catch (error: any) {
        console.error("Update catering inquiry status error:", error);
        res.status(400).json({
          success: false,
          message: userMessage(error, "Gagal memperbarui status permintaan"),
        });
      }
    },
  );

  app.get("/api/catering-inquiries/:id/status", reservationStatusRateLimit, async (req, res) => {
    try {
      const { id } = req.params;
      if (!isCateringPublicId(id)) {
        return res.status(400).json({ success: false, message: "ID permintaan tidak valid" });
      }
      const inquiry = await storage.getCateringInquiryById(id);
      if (!inquiry) {
        return res.status(404).json({ success: false, message: "Permintaan tidak ditemukan" });
      }
      const payload = toPublicCateringStatus(inquiry);
      if (!payload) {
        return res.status(500).json({ success: false, message: "Status permintaan tidak valid" });
      }
      res.json({ success: true, data: payload });
    } catch (error) {
      console.error("Get public catering status error:", error);
      res.status(500).json({ success: false, message: "Gagal mengambil status permintaan" });
    }
  });

  app.get("/api/admin/reservations", requireMainAdmin, memberEndpointSecurity, async (req, res) => {
    try {
      const outlet =
        typeof req.query.outlet === "string" && req.query.outlet.length > 0
          ? req.query.outlet
          : undefined;
      const status =
        typeof req.query.status === "string" && req.query.status.length > 0
          ? (req.query.status as any)
          : undefined;
      const date =
        typeof req.query.date === "string" && req.query.date.length > 0
          ? req.query.date
          : undefined;
      const data = await storage.getReservations({ outlet, status, date });
      res.json({ success: true, data });
    } catch (error) {
      console.error("Get admin reservations error:", error);
      res.status(500).json({ success: false, message: "Gagal mengambil data reservasi" });
    }
  });

  app.get("/api/site-media", async (_req, res) => {
    try {
      const assets = await storage.getSiteMediaAssets();
      const map: Record<string, string> = {};
      for (const asset of assets) map[asset.key] = asset.imagePath;
      res.json({ success: true, data: map });
    } catch (error) {
      // Soft-fail: tabel belum ada / DB sementara gagal — frontend pakai fallback aset bundel
      console.error("Get site media error:", error);
      res.json({ success: true, data: {} });
    }
  });

  app.get("/api/admin/site-media", requireMainAdmin, memberEndpointSecurity, async (_req, res) => {
    try {
      const assets = await storage.getSiteMediaAssets();
      const byKey = new Map(assets.map((a) => [a.key, a]));
      const data = SITE_MEDIA_CATALOG.map((item) => ({
        ...item,
        imagePath: byKey.get(item.key)?.imagePath ?? null,
        updatedAt: byKey.get(item.key)?.updatedAt ?? null,
      }));
      res.json({ success: true, data });
    } catch (error) {
      console.error("Get admin site media error:", error);
      res.status(500).json({ success: false, message: "Gagal memuat daftar foto" });
    }
  });

  app.post(
    "/api/admin/site-media/:key",
    requireMainAdmin,
    memberEndpointSecurity,
    menuUpload.single("image"),
    async (req, res) => {
      let imagePath: string | null = null;
      try {
        const key = req.params.key;
        if (!isSiteMediaKey(key)) {
          return res.status(400).json({ success: false, message: "Key media tidak valid" });
        }
        if (!req.file) {
          return res.status(400).json({ success: false, message: "File gambar wajib diupload" });
        }
        const catalog = SITE_MEDIA_CATALOG.find((item) => item.key === key)!;
        imagePath = await saveUploadedFile(req.file);
        const { asset, previousImagePath } = await storage.upsertSiteMediaAsset({
          key,
          imagePath,
          label: catalog.label,
        });
        if (previousImagePath) await deleteStoredFile(previousImagePath);
        res.json({ success: true, message: "Foto berhasil diperbarui", data: asset });
      } catch (error: any) {
        await deleteStoredFile(imagePath);
        console.error("Upsert site media error:", error);
        res.status(400).json({
          success: false,
          message: userMessage(error, "Gagal mengupload foto"),
        });
      }
    },
  );

  app.delete("/api/admin/site-media/:key", requireMainAdmin, memberEndpointSecurity, async (req, res) => {
    try {
      const removed = await storage.deleteSiteMediaAsset(req.params.key);
      if (removed) await deleteStoredFile(removed.imagePath);
      res.json({ success: true, message: "Foto bawaan dipakai lagi" });
    } catch (error) {
      console.error("Delete site media error:", error);
      res.status(isDatabaseError(error) ? 503 : 400).json({ success: false, message: "Foto belum bisa dikembalikan" });
    }
  });

  app.get("/api/admin/stats", requireMainAdmin, memberEndpointSecurity, async (_req, res) => {
    try {
      const stats = await storage.getAdminStats();
      res.json({
        success: true,
        data: {
          staffCount: stats.staffCount,
          hasActiveCampaign: stats.hasActiveCampaign,
        },
      });
    } catch (error) {
      console.error("Get admin stats error:", error);
      res.status(500).json({ success: false, message: "Gagal mengambil ringkasan sistem" });
    }
  });

  const registerOutletAdminRoutes = (portal: "cikarang" | "bintaro", outletId: string) => {
    app.get(
      `/api/admin/${portal}/stats`,
      requirePortalAdmin(portal),
      memberEndpointSecurity,
      async (_req, res) => {
        try {
          const stats = await storage.getAdminStats(outletId);
          res.json({ success: true, data: stats });
        } catch (error) {
          console.error(`Get ${portal} admin stats error:`, error);
          res.status(500).json({ success: false, message: "Gagal mengambil ringkasan cabang" });
        }
      },
    );

    app.get(
      `/api/admin/${portal}/reservations`,
      requirePortalAdmin(portal),
      memberEndpointSecurity,
      async (req, res) => {
        try {
          const date = typeof req.query.date === "string" ? req.query.date : undefined;
          const statusRaw = typeof req.query.status === "string" ? req.query.status : undefined;
          const status =
            statusRaw && isReservationStatus(statusRaw) ? statusRaw : undefined;
          const data = await storage.getReservations({ date, status, outlet: outletId });
          res.json({ success: true, data });
        } catch (error) {
          console.error(`Get ${portal} reservations error:`, error);
          res.status(500).json({ success: false, message: "Gagal mengambil data reservasi" });
        }
      },
    );

    app.patch(
      `/api/admin/${portal}/reservations/:id/status`,
      requirePortalAdmin(portal),
      memberEndpointSecurity,
      async (req, res) => {
        try {
          const current = await storage.getReservationById(req.params.id);
          if (!current || current.outlet !== outletId) {
            return res.status(403).json({
              success: false,
              message: "Anda hanya dapat mengelola reservasi cabang Anda",
            });
          }
          const { status } = updateReservationStatusSchema.parse(req.body);
          const updated = await storage.updateReservationStatus(req.params.id, status);

          res.json({
            success: true,
            message: "Status reservasi diperbarui",
            data: updated,
          });
        } catch (error: any) {
          console.error(`Update ${portal} reservation status error:`, error);
          res.status(400).json({
            success: false,
            message: error.errors ? "Data tidak valid" : userMessage(error, "Gagal memperbarui status"),
          });
        }
      },
    );
  };

  registerOutletAdminRoutes("cikarang", "pollux-cikarang");
  registerOutletAdminRoutes("bintaro", "bintaro");

  app.get("/api/admin/users", requireMainAdmin, memberEndpointSecurity, async (_req, res) => {
    try {
      const staff = await storage.getStaffUsers();
      res.json({ success: true, data: staff });
    } catch (error) {
      console.error("Get staff users error:", error);
      res.status(500).json({ success: false, message: "Gagal mengambil data user" });
    }
  });

  app.post("/api/admin/users", requireMainAdmin, memberEndpointSecurity, async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      const existing = await storage.getUserByUsername(validatedData.username);
      if (existing) {
        return res.status(400).json({ success: false, message: "Username sudah digunakan" });
      }

      const user = await storage.createUser(validatedData);
      const { password: _, ...safeUser } = user;
      res.json({ success: true, message: "User berhasil dibuat", data: safeUser });
    } catch (error: any) {
      console.error("Create staff user error:", error);
      res.status(400).json({
        success: false,
        message: error.errors ? "Data tidak valid" : userMessage(error, "Gagal membuat user"),
      });
    }
  });

  app.delete("/api/admin/users/:id", requireMainAdmin, memberEndpointSecurity, async (req, res) => {
    try {
      const { id } = req.params;
      if (id === req.session.userId) {
        return res.status(400).json({
          success: false,
          message: "Tidak dapat menghapus akun yang sedang login",
        });
      }

      await storage.deleteStaffUser(id);
      res.json({ success: true, message: "User berhasil dihapus" });
    } catch (error: any) {
      console.error("Delete staff user error:", error);
      res.status(400).json({
        success: false,
        message: userMessage(error, "Gagal menghapus user"),
      });
    }
  });

  app.post(
    "/api/admin/campaigns",
    requireMainAdmin,
    memberEndpointSecurity,
    menuUpload.single("image"),
    async (req, res) => {
      let imagePath: string | null = null;
      try {
        if (!req.file) {
          return res.status(400).json({ success: false, message: "File gambar harus diupload" });
        }

        const validatedData = insertCampaignSchema.parse(req.body);
        imagePath = await saveUploadedFile(req.file);
        const campaign = await storage.createCampaign(
          validatedData,
          imagePath,
          req.session.userId!,
        );
        const live = await storage.updateCampaignStatus(campaign.id, "active");

        res.json({ success: true, message: "Popup aktif", campaign: live });
      } catch (error: any) {
        await deleteStoredFile(imagePath);
        console.error("Create campaign error:", error);
        res.status(400).json({
          success: false,
          message: error.errors?.[0]?.message ?? userMessage(error, "Popup belum tersimpan"),
        });
      }
    },
  );

  app.get("/api/admin/campaigns", requireMainAdmin, memberEndpointSecurity, async (_req, res) => {
    try {
      const campaigns = await storage.getCampaigns();
      res.json({ success: true, campaigns });
    } catch (error) {
      console.error("Get campaigns error:", error);
      res.status(400).json({ success: false, message: "Gagal mengambil data campaigns" });
    }
  });

  app.get("/api/campaigns/active", async (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      const campaign = await storage.getActiveCampaign();
      res.json({ success: true, campaign: campaign || null });
    } catch (error) {
      console.error("Get active campaign error:", error);
      res.status(400).json({ success: false, message: "Gagal mengambil campaign aktif" });
    }
  });

  // Dihitung saat popup benar-benar tampil, bukan setiap beranda dibuka
  app.post("/api/campaigns/:id/view", reservationStatusRateLimit, async (req, res) => {
    try {
      await storage.incrementCampaignViewCount(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Count campaign view error:", error);
      res.status(400).json({ success: false });
    }
  });

  app.patch(
    "/api/admin/campaigns/:id/status",
    requireMainAdmin,
    memberEndpointSecurity,
    async (req, res) => {
      try {
        const { status } = req.body;
        if (status !== "active" && status !== "inactive") {
          return res.status(400).json({
            success: false,
            message: "Status harus 'active' atau 'inactive'",
          });
        }

        const campaign = await storage.updateCampaignStatus(req.params.id, status);
        res.json({
          success: true,
          message:
            status === "active"
              ? "Campaign diaktifkan. Campaign lain otomatis dinonaktifkan."
              : "Campaign dinonaktifkan",
          campaign,
        });
      } catch (error: any) {
        console.error("Update campaign status error:", error);
        res.status(400).json({
          success: false,
          message: userMessage(error, "Gagal mengubah status campaign"),
        });
      }
    },
  );

  app.delete("/api/admin/campaigns/:id", requireMainAdmin, memberEndpointSecurity, async (req, res) => {
    try {
      const campaigns = await storage.getCampaigns();
      const campaign = campaigns.find((c) => c.id === req.params.id);

      await storage.deleteCampaign(req.params.id);
      if (campaign) await deleteStoredFile(campaign.imagePath);
      res.json({ success: true, message: "Campaign berhasil dihapus" });
    } catch (error: any) {
      console.error("Delete campaign error:", error);
      res.status(400).json({
        success: false,
        message: userMessage(error, "Gagal menghapus campaign"),
      });
    }
  });

  app.get("/api/menu", async (_req, res) => {
    try {
      const categories = await storage.getPublicMenu();
      res.json({ success: true, categories });
    } catch (error) {
      console.error("Get public menu error:", error);
      res.status(500).json({ success: false, message: "Gagal mengambil data menu" });
    }
  });

  app.get("/api/menu/featured", async (_req, res) => {
    try {
      const items = await storage.getFeaturedMenuItems(8);
      res.json({ success: true, items });
    } catch (error) {
      console.error("Get featured menu error:", error);
      res.status(500).json({ success: false, message: "Gagal mengambil menu unggulan" });
    }
  });

  const menuErrorMessage = (error: any, fallback: string) => {
    if (dbErrorCode(error) === "23505") {
      return "Slug kategori sudah digunakan. Gunakan slug lain.";
    }
    return userMessage(error, fallback);
  };

  const parseMenuFormBoolean = (value: unknown) => value === "true" || value === true;

  app.get("/api/admin/menu/categories", requireMainAdmin, memberEndpointSecurity, async (_req, res) => {
    try {
      const categories = await storage.getMenuCategories();
      res.json({ success: true, categories });
    } catch (error) {
      console.error("Get menu categories error:", error);
      res.status(500).json({ success: false, message: "Gagal mengambil kategori menu" });
    }
  });

  app.post("/api/admin/menu/categories", requireMainAdmin, memberEndpointSecurity, async (req, res) => {
    try {
      const data = insertMenuCategorySchema.parse(req.body);
      const category = await storage.createMenuCategory(data);
      res.json({ success: true, message: "Kategori berhasil ditambahkan", category });
    } catch (error: any) {
      console.error("Create menu category error:", error);
      res.status(400).json({
        success: false,
        message: menuErrorMessage(error, "Gagal menambah kategori"),
      });
    }
  });

  app.patch(
    "/api/admin/menu/categories/:id",
    requireMainAdmin,
    memberEndpointSecurity,
    async (req, res) => {
      try {
        const data = updateMenuCategorySchema.parse(req.body);
        const category = await storage.updateMenuCategory(req.params.id, data);
        res.json({ success: true, message: "Kategori berhasil diperbarui", category });
      } catch (error: any) {
        console.error("Update menu category error:", error);
        res.status(400).json({
          success: false,
          message: menuErrorMessage(error, "Gagal memperbarui kategori"),
        });
      }
    },
  );

  app.delete(
    "/api/admin/menu/categories/:id",
    requireMainAdmin,
    memberEndpointSecurity,
    async (req, res) => {
      try {
        await storage.deleteMenuCategory(req.params.id);
        res.json({ success: true, message: "Kategori berhasil dihapus" });
      } catch (error: any) {
        console.error("Delete menu category error:", error);
        res.status(400).json({
          success: false,
          message: userMessage(error, "Gagal menghapus kategori"),
        });
      }
    },
  );

  app.get("/api/admin/menu/items", requireMainAdmin, memberEndpointSecurity, async (_req, res) => {
    try {
      const items = await storage.getMenuItems();
      res.json({ success: true, items });
    } catch (error) {
      console.error("Get menu items error:", error);
      res.status(400).json({ success: false, message: "Gagal mengambil item menu" });
    }
  });

  app.post(
    "/api/admin/menu/items",
    requireMainAdmin,
    memberEndpointSecurity,
    menuUpload.single("image"),
    async (req, res) => {
      let imagePath: string | null = null;
      try {
        if (!req.file) {
          return res.status(400).json({ success: false, message: "Foto menu harus diupload" });
        }

        const data = insertMenuItemSchema.parse({
          ...req.body,
          isFeatured: parseMenuFormBoolean(req.body.isFeatured),
          isActive: parseMenuFormBoolean(req.body.isActive),
        });
        imagePath = await saveUploadedFile(req.file);
        const item = await storage.createMenuItem(data, imagePath);
        res.json({ success: true, message: "Item menu berhasil ditambahkan", item });
      } catch (error: any) {
        await deleteStoredFile(imagePath);
        console.error("Create menu item error:", error);
        res.status(400).json({
          success: false,
          message: error.errors ? "Data tidak valid" : userMessage(error, "Gagal menambah item menu"),
        });
      }
    },
  );

  app.patch(
    "/api/admin/menu/items/:id",
    requireMainAdmin,
    memberEndpointSecurity,
    async (req, res) => {
      try {
        const data = updateMenuItemSchema.parse(req.body);
        const item = await storage.updateMenuItem(req.params.id, data);
        res.json({ success: true, message: "Item menu berhasil diperbarui", item });
      } catch (error: any) {
        console.error("Update menu item error:", error);
        res.status(400).json({
          success: false,
          message: error.errors ? "Data tidak valid" : userMessage(error, "Gagal memperbarui item menu"),
        });
      }
    },
  );

  app.patch(
    "/api/admin/menu/items/:id/image",
    requireMainAdmin,
    memberEndpointSecurity,
    menuUpload.single("image"),
    async (req, res) => {
      let imagePath: string | null = null;
      try {
        if (!req.file) {
          return res.status(400).json({ success: false, message: "Foto menu harus diupload" });
        }

        const existing = await storage.getMenuItemById(req.params.id);
        if (!existing) {
          return res.status(404).json({ success: false, message: "Item menu tidak ditemukan" });
        }

        imagePath = await saveUploadedFile(req.file);
        const item = await storage.updateMenuItemImage(req.params.id, imagePath);
        await deleteStoredFile(existing.imagePath);
        res.json({ success: true, message: "Foto menu berhasil diperbarui", item });
      } catch (error: any) {
        await deleteStoredFile(imagePath);
        console.error("Update menu item image error:", error);
        res.status(400).json({
          success: false,
          message: userMessage(error, "Gagal memperbarui foto menu"),
        });
      }
    },
  );

  app.patch(
    "/api/admin/menu/items/:id/status",
    requireMainAdmin,
    memberEndpointSecurity,
    async (req, res) => {
      try {
        const patch = updateMenuItemStatusSchema.parse(req.body);
        const item = await storage.updateMenuItemStatus(req.params.id, patch);
        res.json({ success: true, message: "Status item menu berhasil diperbarui", item });
      } catch (error: any) {
        console.error("Update menu item status error:", error);
        res.status(400).json({
          success: false,
          message: error.errors ? "Data tidak valid" : userMessage(error, "Gagal memperbarui status"),
        });
      }
    },
  );

  app.delete(
    "/api/admin/menu/items/:id",
    requireMainAdmin,
    memberEndpointSecurity,
    async (req, res) => {
      try {
        const deleted = await storage.deleteMenuItem(req.params.id);
        if (deleted) {
          await deleteStoredFile(deleted.imagePath);
        }
        res.json({ success: true, message: "Item menu berhasil dihapus" });
      } catch (error: any) {
        console.error("Delete menu item error:", error);
        res.status(400).json({
          success: false,
          message: userMessage(error, "Gagal menghapus item menu"),
        });
      }
    },
  );

  app.get("/api/whats-on/articles", async (_req, res) => {
    try {
      const articles = await storage.getPublishedWhatsOnArticles();
      res.json({ success: true, articles });
    } catch (error) {
      console.error("Get whats-on articles error:", error);
      res.status(500).json({ success: false, message: "Gagal mengambil artikel" });
    }
  });

  app.get("/api/whats-on/articles/:slug", async (req, res) => {
    try {
      const slug = decodeURIComponent(req.params.slug).trim().toLowerCase();
      const article = await storage.getWhatsOnArticleBySlug(slug, true);
      if (!article) {
        return res.status(404).json({ success: false, message: "Artikel tidak ditemukan" });
      }
      res.json({ success: true, article });
    } catch (error) {
      console.error("Get whats-on article error:", error);
      res.status(500).json({ success: false, message: "Gagal mengambil artikel" });
    }
  });

  app.get("/api/admin/whats-on/articles", requireMainAdmin, memberEndpointSecurity, async (_req, res) => {
    try {
      const articles = await storage.getWhatsOnArticlesAdmin();
      res.json({ success: true, articles });
    } catch (error) {
      console.error("Get admin whats-on articles error:", error);
      res.status(500).json({ success: false, message: "Gagal mengambil artikel" });
    }
  });

  app.get(
    "/api/admin/whats-on/articles/by-slug/:slug",
    requireMainAdmin,
    memberEndpointSecurity,
    async (req, res) => {
      try {
        const slug = decodeURIComponent(req.params.slug).trim().toLowerCase();
        const article = await storage.getWhatsOnArticleBySlug(slug, false);
        if (!article) {
          return res.status(404).json({ success: false, message: "Artikel tidak ditemukan" });
        }
        res.json({ success: true, article });
      } catch (error) {
        console.error("Get admin whats-on article by slug error:", error);
        res.status(500).json({ success: false, message: "Gagal mengambil artikel" });
      }
    },
  );

  const whatsOnErrorMessage = (error: any, fallback: string) => {
    if (dbErrorCode(error) === "23505") {
      return "Slug URL sudah digunakan. Gunakan slug lain.";
    }
    return userMessage(error, fallback);
  };

  /** Judul yang sama tidak menggagalkan simpan: slug kedua menjadi `-2`, dan seterusnya. */
  const freeArticleSlug = async (slug: string) => {
    const taken = new Set((await storage.getWhatsOnArticlesAdmin()).map((a) => a.slug));
    let candidate = slug;
    for (let n = 2; taken.has(candidate); n++) candidate = `${slug.slice(0, 115)}-${n}`;
    return candidate;
  };

  const parseWhatsOnPublished = (value: unknown) => value === "true" || value === true;

  app.post(
    "/api/admin/whats-on/articles",
    requireMainAdmin,
    memberEndpointSecurity,
    articleUpload.single("image"),
    async (req, res) => {
      let imagePath: string | null = null;
      try {
        const body = insertWhatsOnArticleSchema.parse({
          ...req.body,
          isPublished: parseWhatsOnPublished(req.body.isPublished),
        });
        body.slug = await freeArticleSlug(body.slug);
        imagePath = req.file ? await saveUploadedFile(req.file) : null;
        const article = await storage.createWhatsOnArticle(body, imagePath);
        res.json({ success: true, message: "Artikel berhasil ditambahkan", article });
      } catch (error: any) {
        await deleteStoredFile(imagePath);
        console.error("Create whats-on article error:", error);
        res.status(400).json({
          success: false,
          message: whatsOnErrorMessage(error, "Gagal menambah artikel"),
        });
      }
    },
  );

  app.patch(
    "/api/admin/whats-on/articles/:id",
    requireMainAdmin,
    memberEndpointSecurity,
    async (req, res) => {
      try {
        const body = updateWhatsOnArticleSchema.parse(req.body);
        const article = await storage.updateWhatsOnArticle(req.params.id, body);
        res.json({ success: true, message: "Artikel berhasil diperbarui", article });
      } catch (error: any) {
        console.error("Update whats-on article error:", error);
        res.status(400).json({
          success: false,
          message: whatsOnErrorMessage(error, "Gagal memperbarui artikel"),
        });
      }
    },
  );

  app.patch(
    "/api/admin/whats-on/articles/:id/image",
    requireMainAdmin,
    memberEndpointSecurity,
    articleUpload.single("image"),
    async (req, res) => {
      let imagePath: string | null = null;
      try {
        if (!req.file) {
          return res.status(400).json({ success: false, message: "Foto artikel harus diupload" });
        }
        const existing = (await storage.getWhatsOnArticlesAdmin()).find((a) => a.id === req.params.id);
        if (!existing) {
          return res.status(404).json({ success: false, message: "Artikel tidak ditemukan" });
        }
        imagePath = await saveUploadedFile(req.file);
        const article = await storage.updateWhatsOnArticleImage(req.params.id, imagePath);
        await deleteStoredFile(existing.imagePath);
        res.json({ success: true, message: "Foto artikel berhasil diperbarui", article });
      } catch (error: any) {
        await deleteStoredFile(imagePath);
        console.error("Update whats-on article image error:", error);
        res.status(400).json({
          success: false,
          message: userMessage(error, "Gagal memperbarui foto artikel"),
        });
      }
    },
  );

  app.patch(
    "/api/admin/whats-on/articles/:id/publish",
    requireMainAdmin,
    memberEndpointSecurity,
    async (req, res) => {
      try {
        const { isPublished } = updateWhatsOnArticlePublishSchema.parse(req.body);
        const article = await storage.updateWhatsOnArticlePublish(req.params.id, isPublished);
        res.json({
          success: true,
          message: isPublished ? "Artikel dipublikasikan" : "Artikel disembunyikan",
          article,
        });
      } catch (error: any) {
        console.error("Update whats-on publish error:", error);
        res.status(400).json({
          success: false,
          message: userMessage(error, "Gagal mengubah status artikel"),
        });
      }
    },
  );

  app.delete(
    "/api/admin/whats-on/articles/:id",
    requireMainAdmin,
    memberEndpointSecurity,
    async (req, res) => {
      try {
        const deleted = await storage.deleteWhatsOnArticle(req.params.id);
        await deleteStoredFile(deleted?.imagePath);
        res.json({ success: true, message: "Artikel berhasil dihapus" });
      } catch (error: any) {
        console.error("Delete whats-on article error:", error);
        res.status(400).json({
          success: false,
          message: userMessage(error, "Gagal menghapus artikel"),
        });
      }
    },
  );

  // Limiter sendiri agar sesi edit teks yang panjang tidak menghabiskan kuota admin lain
  const siteTextAdminRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 600,
    message: {
      success: false,
      message: "Terlalu banyak permintaan. Coba lagi dalam beberapa menit.",
    },
    standardHeaders: true,
    legacyHeaders: false,
  });

  const toAdminSiteText = (row: SiteText) => ({
    key: row.key,
    valueId: row.valueId,
    valueEn: row.valueEn,
    updatedAt: row.updatedAt.toISOString(),
  });

  app.get("/api/site-texts", async (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      const rows = await storage.getSiteTexts();
      const texts: Record<string, { id: string; en: string }> = {};
      for (const row of rows) {
        if (SITE_TEXT_MAP.has(row.key)) texts[row.key] = { id: row.valueId, en: row.valueEn };
      }
      res.json({ success: true, texts });
    } catch (error) {
      // Jangan soft-fail kosong: client akan meng-cache teks default dan copywriting CMS "hilang"
      console.error("Get site texts error:", error);
      const code = dbErrorCode(error);
      if (code === "42P01") {
        // relation does not exist — tabel belum di-push; fallback aman ke default registry
        return res.json({ success: true, texts: {} });
      }
      res.status(500).json({ success: false, message: "Gagal mengambil teks website" });
    }
  });

  app.get("/api/admin/site-texts", requireMainAdmin, siteTextAdminRateLimit, async (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      const rows = await storage.getSiteTexts();
      res.json({ success: true, texts: rows.map(toAdminSiteText) });
    } catch (error) {
      console.error("Get admin site texts error:", error);
      res.status(500).json({ success: false, message: "Gagal mengambil teks website" });
    }
  });

  app.put("/api/admin/site-texts/:key", requireMainAdmin, siteTextAdminRateLimit, async (req, res) => {
    try {
      const def = SITE_TEXT_MAP.get(req.params.key);
      if (!def) {
        return res.status(404).json({ success: false, message: "Teks tidak dikenal" });
      }

      const normalize = (value: unknown) =>
        typeof value === "string" ? value.replace(/\r\n?/g, "\n") : value;
      const body = updateSiteTextSchema.parse({
        ...req.body,
        valueId: normalize(req.body?.valueId),
        valueEn: normalize(req.body?.valueEn),
      });

      const maxLength = siteTextMaxLength(def);
      if (body.valueId.length > maxLength || body.valueEn.length > maxLength) {
        return res.status(400).json({
          success: false,
          message: `Teks maksimal ${maxLength} karakter`,
        });
      }
      if (!def.multiline && !def.list && (/\n/.test(body.valueId) || /\n/.test(body.valueEn))) {
        return res.status(400).json({ success: false, message: "Teks ini harus satu baris" });
      }
      const missingCodes = Array.from(
        new Set([
          ...missingSiteTextPlaceholders(def.id, body.valueId),
          ...missingSiteTextPlaceholders(def.en, body.valueEn),
        ]),
      );
      if (missingCodes.length > 0) {
        return res.status(400).json({
          success: false,
          message: `Kode ${missingCodes.join(", ")} wajib tetap ada di teks`,
        });
      }

      const result = await storage.saveSiteText({
        key: def.key,
        valueId: body.valueId,
        valueEn: body.valueEn,
        updatedBy: req.session.userId ?? null,
        expectedUpdatedAt:
          body.expectedUpdatedAt === undefined
            ? undefined
            : body.expectedUpdatedAt === null
              ? null
              : new Date(body.expectedUpdatedAt),
      });

      if ("conflict" in result) {
        return res.status(409).json({
          success: false,
          message: "Teks ini baru saja diubah admin lain. Muat ulang halaman untuk melihat versi terbaru.",
        });
      }

      res.json({
        success: true,
        message: "Teks berhasil disimpan",
        text: toAdminSiteText(result.row),
      });
    } catch (error: any) {
      console.error("Save site text error:", error);
      res.status(400).json({
        success: false,
        message: userMessage(error, "Gagal menyimpan teks"),
      });
    }
  });

  app.delete("/api/admin/site-texts/:key", requireMainAdmin, siteTextAdminRateLimit, async (req, res) => {
    try {
      if (!SITE_TEXT_MAP.has(req.params.key)) {
        return res.status(404).json({ success: false, message: "Teks tidak dikenal" });
      }
      await storage.deleteSiteText(req.params.key);
      res.json({ success: true, message: "Teks dikembalikan ke default" });
    } catch (error: any) {
      console.error("Reset site text error:", error);
      res.status(400).json({
        success: false,
        message: userMessage(error, "Gagal mengembalikan teks"),
      });
    }
  });

  app.get("/sitemap.xml", async (_req, res) => {
    const baseUrl = "https://gadangbarubahindonesia.id";
    const currentDate = new Date().toISOString();

    const staticUrls = [
      { loc: `${baseUrl}/`, priority: "1.0", changefreq: "weekly", lastmod: currentDate },
      { loc: `${baseUrl}/about`, priority: "0.9", changefreq: "monthly", lastmod: currentDate },
      { loc: `${baseUrl}/menu`, priority: "0.9", changefreq: "weekly", lastmod: currentDate },
      { loc: `${baseUrl}/catering`, priority: "0.9", changefreq: "monthly", lastmod: currentDate },
      { loc: `${baseUrl}/kemitraan`, priority: "0.9", changefreq: "monthly", lastmod: currentDate },
      { loc: `${baseUrl}/reservasi`, priority: "0.9", changefreq: "weekly", lastmod: currentDate },
      { loc: `${baseUrl}/whats-on`, priority: "0.8", changefreq: "weekly", lastmod: currentDate },
      { loc: `${baseUrl}/faq`, priority: "0.7", changefreq: "monthly", lastmod: currentDate },
      { loc: `${baseUrl}/career`, priority: "0.5", changefreq: "monthly", lastmod: currentDate },
      { loc: `${baseUrl}/services/outlet`, priority: "0.8", changefreq: "monthly", lastmod: currentDate },
    ];

    let articleUrls: Array<{
      loc: string;
      priority: string;
      changefreq: string;
      lastmod: string;
    }> = [];

    try {
      const articles = await storage.getPublishedWhatsOnArticles();
      articleUrls = articles.map((article) => ({
        loc: `${baseUrl}/whats-on/${article.slug}`,
        priority: "0.7",
        changefreq: "monthly",
        lastmod: article.updatedAt?.toISOString?.() ?? currentDate,
      }));
    } catch (error) {
      console.error("Sitemap whats-on articles error:", error);
    }

    const urls = [...staticUrls, ...articleUrls];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

    res.header("Content-Type", "application/xml");
    res.send(sitemap);
  });

  const httpServer = createServer(app);
  return httpServer;
}
