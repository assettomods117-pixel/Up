import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCodeSchema } from "@shared/schema";
import { randomUUID } from "crypto";
import { z } from "zod";
import { getRandomItem, generateRandomCode } from "./minecraftItems";

const COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
const API_TOKEN = process.env.API_TOKEN || "TOKEN_SECRETO_AQUI";

// Simple in-memory session store for admin
const adminSessions = new Set<string>();

// Helper to get or create visitor ID from cookies
function getVisitorId(req: Request, res: Response): string {
  let visitorId = req.cookies?.visitorId;
  if (!visitorId) {
    visitorId = randomUUID();
    res.cookie("visitorId", visitorId, {
      maxAge: 365 * 24 * 60 * 60 * 1000, // 1 year
      httpOnly: true,
      sameSite: "lax",
    });
  }
  return visitorId;
}

// Admin auth middleware
function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const sessionToken = req.cookies?.adminSession;
  if (!sessionToken || !adminSessions.has(sessionToken)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

// Update code schema for validation
const updateCodeSchema = z.object({
  code: z.string().optional(),
  name: z.string().optional(),
  description: z.string().nullable().optional(),
  rarity: z.enum(["common", "rare", "epic", "legendary"]).optional(),
  isActive: z.boolean().optional(),
}).partial();

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Get active codes only (public - for roulette display)
  app.get("/api/codes/active", async (req: Request, res: Response) => {
    try {
      const codes = await storage.getActiveCodes();
      res.json(codes);
    } catch (error) {
      console.error("Error fetching active codes:", error);
      res.status(500).json({ error: "Failed to fetch codes" });
    }
  });

  // Get all codes (admin only - protected)
  app.get("/api/codes", requireAdmin, async (req: Request, res: Response) => {
    try {
      const codes = await storage.getAllCodes();
      res.json(codes);
    } catch (error) {
      console.error("Error fetching codes:", error);
      res.status(500).json({ error: "Failed to fetch codes" });
    }
  });

  // Create a new code (admin only)
  app.post("/api/codes", requireAdmin, async (req: Request, res: Response) => {
    try {
      const validatedData = insertCodeSchema.parse(req.body);
      const code = await storage.createCode(validatedData);
      res.status(201).json(code);
    } catch (error) {
      console.error("Error creating code:", error);
      res.status(400).json({ error: "Invalid code data" });
    }
  });

  // Generate a new code with random item (admin only)
  app.post("/api/codes/generate", requireAdmin, async (req: Request, res: Response) => {
    try {
      const { rarity } = req.body;
      
      // Generate random item based on rarity (or random if not specified)
      const { item, amount, command } = getRandomItem(rarity);
      
      // Generate random code
      const codeStr = generateRandomCode();
      
      // Create code with random item
      const code = await storage.createCode({
        code: codeStr,
        name: `${amount}x ${item.name}`,
        description: `Ganhe ${amount}x ${item.name}!`,
        rarity: item.rarity,
        rewardCommand: command,
        rewardItem: item.id,
        rewardAmount: amount,
        isActive: true,
      });
      
      res.status(201).json(code);
    } catch (error) {
      console.error("Error generating code:", error);
      res.status(500).json({ error: "Failed to generate code" });
    }
  });

  // Update a code (admin only)
  app.patch("/api/codes/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const validatedData = updateCodeSchema.parse(req.body);
      const code = await storage.updateCode(id, validatedData);
      if (!code) {
        return res.status(404).json({ error: "Code not found" });
      }
      res.json(code);
    } catch (error) {
      console.error("Error updating code:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid update data", details: error.errors });
      }
      res.status(400).json({ error: "Failed to update code" });
    }
  });

  // Delete a code (admin only)
  app.delete("/api/codes/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteCode(id);
      if (!deleted) {
        return res.status(404).json({ error: "Code not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting code:", error);
      res.status(500).json({ error: "Failed to delete code" });
    }
  });

  // Get user's spins
  app.get("/api/spins", async (req: Request, res: Response) => {
    try {
      const visitorId = getVisitorId(req, res);
      const spins = await storage.getSpinsByVisitor(visitorId);
      res.json(spins);
    } catch (error) {
      console.error("Error fetching spins:", error);
      res.status(500).json({ error: "Failed to fetch spins" });
    }
  });

  // Check if user can spin
  app.get("/api/can-spin", async (req: Request, res: Response) => {
    try {
      const visitorId = getVisitorId(req, res);
      const lastSpin = await storage.getLastSpinByVisitor(visitorId);
      
      if (!lastSpin) {
        return res.json({ canSpin: true, lastSpinAt: null, nextSpinAt: null });
      }

      const lastSpinTime = new Date(lastSpin.spunAt).getTime();
      const nextSpinTime = lastSpinTime + COOLDOWN_MS;
      const now = Date.now();
      const canSpin = now >= nextSpinTime;

      res.json({
        canSpin,
        lastSpinAt: lastSpin.spunAt,
        nextSpinAt: canSpin ? null : new Date(nextSpinTime).toISOString(),
      });
    } catch (error) {
      console.error("Error checking spin status:", error);
      res.status(500).json({ error: "Failed to check spin status" });
    }
  });

  // Spin the roulette
  app.post("/api/spin", async (req: Request, res: Response) => {
    try {
      const visitorId = getVisitorId(req, res);
      
      // Check cooldown
      const lastSpin = await storage.getLastSpinByVisitor(visitorId);
      if (lastSpin) {
        const lastSpinTime = new Date(lastSpin.spunAt).getTime();
        const nextSpinTime = lastSpinTime + COOLDOWN_MS;
        if (Date.now() < nextSpinTime) {
          return res.status(429).json({ 
            error: "Cooldown active",
            nextSpinAt: new Date(nextSpinTime).toISOString()
          });
        }
      }

      // Get active codes
      const activeCodes = await storage.getActiveCodes();
      if (activeCodes.length === 0) {
        return res.status(400).json({ error: "No active codes available" });
      }

      // Random selection with weighted probability based on rarity
      // Lower weight = rarer
      const weights: Record<string, number> = {
        legendary: 1,
        epic: 3,
        rare: 6,
        common: 10,
      };

      const weightedCodes: typeof activeCodes = [];
      for (const code of activeCodes) {
        const weight = weights[code.rarity] || 10;
        for (let i = 0; i < weight; i++) {
          weightedCodes.push(code);
        }
      }

      const randomIndex = Math.floor(Math.random() * weightedCodes.length);
      const wonCode = weightedCodes[randomIndex];

      // Save spin
      const spin = await storage.createSpin({
        visitorId,
        codeId: wonCode.id,
        code: wonCode.code,
        codeName: wonCode.name,
        rarity: wonCode.rarity,
      });

      res.json(spin);
    } catch (error) {
      console.error("Error spinning:", error);
      res.status(500).json({ error: "Failed to spin" });
    }
  });

  // Admin login - creates session
  app.post("/api/admin/login", async (req: Request, res: Response) => {
    try {
      const { password } = req.body;
      if (password === ADMIN_PASSWORD) {
        const sessionToken = randomUUID();
        adminSessions.add(sessionToken);
        res.cookie("adminSession", sessionToken, {
          maxAge: 24 * 60 * 60 * 1000, // 24 hours
          httpOnly: true,
          sameSite: "lax",
        });
        res.json({ success: true });
      } else {
        res.status(401).json({ error: "Invalid password" });
      }
    } catch (error) {
      console.error("Error logging in:", error);
      res.status(500).json({ error: "Failed to login" });
    }
  });

  // Admin verify - check if session is valid
  app.get("/api/admin/check", async (req: Request, res: Response) => {
    const sessionToken = req.cookies?.adminSession;
    const valid = sessionToken && adminSessions.has(sessionToken);
    res.json({ authenticated: !!valid });
  });

  // Admin logout
  app.post("/api/admin/logout", async (req: Request, res: Response) => {
    const sessionToken = req.cookies?.adminSession;
    if (sessionToken) {
      adminSessions.delete(sessionToken);
    }
    res.clearCookie("adminSession");
    res.json({ success: true });
  });

  // Legacy verify endpoint for compatibility
  app.post("/api/admin/verify", async (req: Request, res: Response) => {
    try {
      const { password } = req.body;
      if (password === ADMIN_PASSWORD) {
        const sessionToken = randomUUID();
        adminSessions.add(sessionToken);
        res.cookie("adminSession", sessionToken, {
          maxAge: 24 * 60 * 60 * 1000, // 24 hours
          httpOnly: true,
          sameSite: "lax",
        });
        res.json({ valid: true });
      } else {
        res.json({ valid: false });
      }
    } catch (error) {
      console.error("Error verifying admin:", error);
      res.status(500).json({ error: "Failed to verify" });
    }
  });

  // Admin stats (protected)
  app.get("/api/admin/stats", requireAdmin, async (req: Request, res: Response) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  // Admin recent spins (protected)
  app.get("/api/admin/recent-spins", requireAdmin, async (req: Request, res: Response) => {
    try {
      const spins = await storage.getRecentSpins(20);
      res.json(spins);
    } catch (error) {
      console.error("Error fetching recent spins:", error);
      res.status(500).json({ error: "Failed to fetch spins" });
    }
  });

  // Admin redemptions (protected)
  app.get("/api/admin/redemptions", requireAdmin, async (req: Request, res: Response) => {
    try {
      const redemptions = await storage.getRedemptions();
      res.json(redemptions);
    } catch (error) {
      console.error("Error fetching redemptions:", error);
      res.status(500).json({ error: "Failed to fetch redemptions" });
    }
  });

  // ===== PLUGIN API - /api/redeem =====
  // This endpoint is called by the Minecraft plugin to redeem codes
  // Expected: GET /api/redeem?player=NAME&code=CODE&token=TOKEN
  // Returns: "OK:command" if valid (command to execute), error message otherwise
  app.get("/api/redeem", async (req: Request, res: Response) => {
    try {
      const { player, code, token } = req.query;

      // Validate parameters
      if (!player || typeof player !== "string") {
        return res.status(400).send("INVALID_PLAYER");
      }
      if (!code || typeof code !== "string") {
        return res.status(400).send("INVALID_CODE");
      }
      if (!token || token !== API_TOKEN) {
        return res.status(401).send("INVALID_TOKEN");
      }

      // Check if code exists
      const codeData = await storage.getCodeByCode(code);
      if (!codeData) {
        return res.status(404).send("CODE_NOT_FOUND");
      }

      // Check if code is active
      if (!codeData.isActive) {
        return res.status(400).send("CODE_INACTIVE");
      }

      // Check if code was already redeemed
      const isRedeemed = await storage.isCodeRedeemed(code);
      if (isRedeemed) {
        return res.status(400).send("CODE_ALREADY_USED");
      }

      // Redeem the code
      await storage.createRedemption({
        playerName: player,
        code: code,
      });

      // Return OK with the reward command
      // Format: OK:give %player% diamond 5
      res.send(`OK:${codeData.rewardCommand}`);
    } catch (error) {
      console.error("Error redeeming code:", error);
      res.status(500).send("ERROR");
    }
  });

  return httpServer;
}
