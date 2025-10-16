import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertDrugSchema, dispenseDrugSchema } from "@shared/schema";
import bcrypt from "bcrypt";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication Routes
  
  // Register new user
  app.post("/api/auth/register", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ error: "Email already registered" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(validatedData.password, 10);

      // Create user
      const user = await storage.createUser({
        ...validatedData,
        password: hashedPassword,
      });

      // Return user without password
      const { password, ...userWithoutPassword } = user;
      res.json({ 
        message: "User registered successfully",
        user: userWithoutPassword,
      });
    } catch (error: any) {
      res.status(400).json({ 
        error: error.message || "Registration failed" 
      });
    }
  });

  // Login user
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
      }

      // Find user
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      // Verify password
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: "Invalid password" });
      }

      // Return user without password
      const { password: _, ...userWithoutPassword } = user;
      res.json({
        message: "Login successful",
        user: userWithoutPassword,
      });
    } catch (error: any) {
      res.status(500).json({ 
        error: error.message || "Login failed" 
      });
    }
  });

  // Drug Routes

  // Get all drugs
  app.get("/api/drugs", async (_req, res) => {
    try {
      const drugs = await storage.getAllDrugs();
      res.json(drugs);
    } catch (error: any) {
      res.status(500).json({ 
        error: error.message || "Failed to fetch drugs" 
      });
    }
  });

  // Add new drug (Manufacturer)
  app.post("/api/drugs", async (req, res) => {
    try {
      const validatedData = insertDrugSchema.parse(req.body);

      // Check if product ID already exists
      const existingDrug = await storage.getDrugByProductId(validatedData.productId);
      if (existingDrug) {
        return res.status(400).json({ error: "Product ID already exists" });
      }

      // Create drug
      const drug = await storage.createDrug(validatedData);
      res.json({
        message: "Drug added successfully",
        drug,
      });
    } catch (error: any) {
      res.status(400).json({ 
        error: error.message || "Failed to add drug" 
      });
    }
  });

  // Dispense drug (Pharmacist)
  app.post("/api/drugs/dispense", async (req, res) => {
    try {
      const validatedData = dispenseDrugSchema.parse(req.body);
      const { productId, quantity } = validatedData;

      // Find drug
      const drug = await storage.getDrugByProductId(productId);
      if (!drug) {
        return res.status(404).json({ error: "Drug not found" });
      }

      // Check stock availability
      const currentStock = drug.stock || 0;
      if (currentStock < quantity) {
        return res.status(400).json({ 
          error: `Insufficient stock. Only ${currentStock} units available` 
        });
      }

      // Update stock
      const newStock = currentStock - quantity;
      const updatedDrug = await storage.updateDrugStock(productId, newStock);

      res.json({
        message: `Dispensed ${quantity} units of ${drug.name}`,
        remaining: newStock,
        drug: updatedDrug,
      });
    } catch (error: any) {
      res.status(400).json({ 
        error: error.message || "Failed to dispense drug" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
