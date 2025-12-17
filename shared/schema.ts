import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Códigos disponíveis no sistema
export const codes = pgTable("codes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  rarity: text("rarity").notNull().default("common"), // common, rare, epic, legendary
  rewardCommand: text("reward_command").notNull().default("give %player% diamond 1"), // comando executado no servidor
  rewardItem: text("reward_item").notNull().default("diamond"), // item para exibição
  rewardAmount: integer("reward_amount").notNull().default(1), // quantidade do item
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Histórico de códigos sorteados pelos usuários
export const spins = pgTable("spins", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  visitorId: text("visitor_id").notNull(),
  codeId: varchar("code_id").references(() => codes.id),
  code: text("code").notNull(),
  codeName: text("code_name").notNull(),
  rarity: text("rarity").notNull(),
  spunAt: timestamp("spun_at").defaultNow().notNull(),
});

// Configurações do sistema
export const settings = pgTable("settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
});

// Admins
export const admins = pgTable("admins", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

// Resgates de códigos no servidor (via plugin)
export const redemptions = pgTable("redemptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  playerName: text("player_name").notNull(),
  code: text("code").notNull(),
  redeemedAt: timestamp("redeemed_at").defaultNow().notNull(),
});

// Relations
export const codesRelations = relations(codes, ({ many }) => ({
  spins: many(spins),
}));

export const spinsRelations = relations(spins, ({ one }) => ({
  codeRef: one(codes, {
    fields: [spins.codeId],
    references: [codes.id],
  }),
}));

// Insert Schemas
export const insertCodeSchema = createInsertSchema(codes).omit({
  id: true,
  createdAt: true,
});

export const insertSpinSchema = createInsertSchema(spins).omit({
  id: true,
  spunAt: true,
});

export const insertAdminSchema = createInsertSchema(admins).omit({
  id: true,
});

export const insertRedemptionSchema = createInsertSchema(redemptions).omit({
  id: true,
  redeemedAt: true,
});

// Types
export type Code = typeof codes.$inferSelect;
export type InsertCode = z.infer<typeof insertCodeSchema>;
export type Spin = typeof spins.$inferSelect;
export type InsertSpin = z.infer<typeof insertSpinSchema>;
export type Admin = typeof admins.$inferSelect;
export type InsertAdmin = z.infer<typeof insertAdminSchema>;
export type Setting = typeof settings.$inferSelect;
export type Redemption = typeof redemptions.$inferSelect;
export type InsertRedemption = z.infer<typeof insertRedemptionSchema>;
