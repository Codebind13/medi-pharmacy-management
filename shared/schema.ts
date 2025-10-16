import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull(), // 'manufacturer' | 'supplier' | 'pharmacist' | 'patient'
});

export const drugs = pgTable("drugs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  productId: text("product_id").notNull().unique(),
  name: text("name").notNull(),
  manufactureDate: text("manufacture_date"),
  expiryDate: text("expiry_date"),
  price: decimal("price", { precision: 10, scale: 2 }),
  stock: integer("stock").notNull().default(0),
});

export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  password: true,
  role: true,
}).extend({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["manufacturer", "supplier", "pharmacist", "patient"], {
    required_error: "Please select a role",
  }),
});

export const loginUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const insertDrugSchema = createInsertSchema(drugs).pick({
  productId: true,
  name: true,
  manufactureDate: true,
  expiryDate: true,
  price: true,
  stock: true,
}).extend({
  productId: z.string().min(1, "Product ID is required"),
  name: z.string().min(1, "Drug name is required"),
  manufactureDate: z.string().optional(),
  expiryDate: z.string().optional(),
  price: z.string().optional(),
  stock: z.coerce.number().min(0, "Stock must be 0 or greater"),
});

export const dispenseDrugSchema = z.object({
  productId: z.string().min(1, "Product ID is required"),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1"),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type LoginUser = z.infer<typeof loginUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertDrug = z.infer<typeof insertDrugSchema>;
export type Drug = typeof drugs.$inferSelect;
export type DispenseDrug = z.infer<typeof dispenseDrugSchema>;

export type UserRole = "manufacturer" | "supplier" | "pharmacist" | "patient";
