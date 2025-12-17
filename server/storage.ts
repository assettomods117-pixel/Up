import { 
  codes, 
  spins, 
  admins, 
  settings,
  redemptions,
  type Code, 
  type InsertCode,
  type Spin,
  type InsertSpin,
  type Admin,
  type InsertAdmin,
  type Setting,
  type Redemption,
  type InsertRedemption
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql, and, gte } from "drizzle-orm";

export interface IStorage {
  // Codes
  getAllCodes(): Promise<Code[]>;
  getActiveCodes(): Promise<Code[]>;
  getCodeById(id: string): Promise<Code | undefined>;
  createCode(code: InsertCode): Promise<Code>;
  updateCode(id: string, data: Partial<InsertCode>): Promise<Code | undefined>;
  deleteCode(id: string): Promise<boolean>;
  
  // Spins
  getSpinsByVisitor(visitorId: string): Promise<Spin[]>;
  getLastSpinByVisitor(visitorId: string): Promise<Spin | undefined>;
  getAllSpins(): Promise<Spin[]>;
  getRecentSpins(limit: number): Promise<Spin[]>;
  getSpinsToday(): Promise<number>;
  createSpin(spin: InsertSpin): Promise<Spin>;
  
  // Admin
  getAdminByUsername(username: string): Promise<Admin | undefined>;
  createAdmin(admin: InsertAdmin): Promise<Admin>;
  
  // Settings
  getSetting(key: string): Promise<string | undefined>;
  setSetting(key: string, value: string): Promise<void>;
  
  // Stats
  getStats(): Promise<{
    totalCodes: number;
    activeCodes: number;
    totalSpins: number;
    spinsToday: number;
  }>;
  
  // Redemptions (plugin)
  getCodeByCode(code: string): Promise<Code | undefined>;
  isCodeRedeemed(code: string): Promise<boolean>;
  createRedemption(redemption: InsertRedemption): Promise<Redemption>;
  getRedemptions(): Promise<Redemption[]>;
}

export class DatabaseStorage implements IStorage {
  // Codes
  async getAllCodes(): Promise<Code[]> {
    return await db.select().from(codes).orderBy(desc(codes.createdAt));
  }

  async getActiveCodes(): Promise<Code[]> {
    return await db.select().from(codes).where(eq(codes.isActive, true));
  }

  async getCodeById(id: string): Promise<Code | undefined> {
    const [code] = await db.select().from(codes).where(eq(codes.id, id));
    return code || undefined;
  }

  async createCode(code: InsertCode): Promise<Code> {
    const [created] = await db.insert(codes).values(code).returning();
    return created;
  }

  async updateCode(id: string, data: Partial<InsertCode>): Promise<Code | undefined> {
    const [updated] = await db
      .update(codes)
      .set(data)
      .where(eq(codes.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteCode(id: string): Promise<boolean> {
    const result = await db.delete(codes).where(eq(codes.id, id)).returning();
    return result.length > 0;
  }

  // Spins
  async getSpinsByVisitor(visitorId: string): Promise<Spin[]> {
    return await db
      .select()
      .from(spins)
      .where(eq(spins.visitorId, visitorId))
      .orderBy(desc(spins.spunAt));
  }

  async getLastSpinByVisitor(visitorId: string): Promise<Spin | undefined> {
    const [spin] = await db
      .select()
      .from(spins)
      .where(eq(spins.visitorId, visitorId))
      .orderBy(desc(spins.spunAt))
      .limit(1);
    return spin || undefined;
  }

  async getAllSpins(): Promise<Spin[]> {
    return await db.select().from(spins).orderBy(desc(spins.spunAt));
  }

  async getRecentSpins(limit: number): Promise<Spin[]> {
    return await db
      .select()
      .from(spins)
      .orderBy(desc(spins.spunAt))
      .limit(limit);
  }

  async getSpinsToday(): Promise<number> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const result = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(spins)
      .where(gte(spins.spunAt, today));
    
    return result[0]?.count || 0;
  }

  async createSpin(spin: InsertSpin): Promise<Spin> {
    const [created] = await db.insert(spins).values(spin).returning();
    return created;
  }

  // Admin
  async getAdminByUsername(username: string): Promise<Admin | undefined> {
    const [admin] = await db
      .select()
      .from(admins)
      .where(eq(admins.username, username));
    return admin || undefined;
  }

  async createAdmin(admin: InsertAdmin): Promise<Admin> {
    const [created] = await db.insert(admins).values(admin).returning();
    return created;
  }

  // Settings
  async getSetting(key: string): Promise<string | undefined> {
    const [setting] = await db
      .select()
      .from(settings)
      .where(eq(settings.key, key));
    return setting?.value;
  }

  async setSetting(key: string, value: string): Promise<void> {
    await db
      .insert(settings)
      .values({ key, value })
      .onConflictDoUpdate({
        target: settings.key,
        set: { value },
      });
  }

  // Stats
  async getStats(): Promise<{
    totalCodes: number;
    activeCodes: number;
    totalSpins: number;
    spinsToday: number;
  }> {
    const [totalCodesResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(codes);
    
    const [activeCodesResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(codes)
      .where(eq(codes.isActive, true));
    
    const [totalSpinsResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(spins);
    
    const spinsToday = await this.getSpinsToday();

    return {
      totalCodes: totalCodesResult?.count || 0,
      activeCodes: activeCodesResult?.count || 0,
      totalSpins: totalSpinsResult?.count || 0,
      spinsToday,
    };
  }

  // Redemptions (plugin)
  async getCodeByCode(code: string): Promise<Code | undefined> {
    const [result] = await db.select().from(codes).where(eq(codes.code, code));
    return result || undefined;
  }

  async isCodeRedeemed(code: string): Promise<boolean> {
    const [result] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(redemptions)
      .where(eq(redemptions.code, code));
    return (result?.count || 0) > 0;
  }

  async createRedemption(redemption: InsertRedemption): Promise<Redemption> {
    const [created] = await db.insert(redemptions).values(redemption).returning();
    return created;
  }

  async getRedemptions(): Promise<Redemption[]> {
    return await db.select().from(redemptions).orderBy(desc(redemptions.redeemedAt));
  }
}

export const storage = new DatabaseStorage();
