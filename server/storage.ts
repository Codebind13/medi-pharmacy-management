import { type User, type InsertUser, type Drug, type InsertDrug } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Drug methods
  getDrug(id: string): Promise<Drug | undefined>;
  getDrugByProductId(productId: string): Promise<Drug | undefined>;
  getAllDrugs(): Promise<Drug[]>;
  createDrug(drug: InsertDrug): Promise<Drug>;
  updateDrugStock(productId: string, newStock: number): Promise<Drug>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private drugs: Map<string, Drug>;

  constructor() {
    this.users = new Map();
    this.drugs = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getDrug(id: string): Promise<Drug | undefined> {
    return this.drugs.get(id);
  }

  async getDrugByProductId(productId: string): Promise<Drug | undefined> {
    return Array.from(this.drugs.values()).find(
      (drug) => drug.productId === productId,
    );
  }

  async getAllDrugs(): Promise<Drug[]> {
    return Array.from(this.drugs.values());
  }

  async createDrug(insertDrug: InsertDrug): Promise<Drug> {
    const id = randomUUID();
    const drug: Drug = { 
      ...insertDrug, 
      id,
      stock: insertDrug.stock || 0,
    };
    this.drugs.set(id, drug);
    return drug;
  }

  async updateDrugStock(productId: string, newStock: number): Promise<Drug> {
    const drug = await this.getDrugByProductId(productId);
    if (!drug) {
      throw new Error("Drug not found");
    }
    drug.stock = newStock;
    this.drugs.set(drug.id, drug);
    return drug;
  }
}

export const storage = new MemStorage();
