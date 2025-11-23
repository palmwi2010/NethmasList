import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWishlistItemSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/family-members", async (_req, res) => {
    try {
      const members = await storage.getAllFamilyMembers();
      res.json(members);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch family members" });
    }
  });

  app.get("/api/family-members/:id", async (req, res) => {
    try {
      const member = await storage.getFamilyMember(req.params.id);
      if (!member) {
        return res.status(404).json({ error: "Family member not found" });
      }
      res.json(member);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch family member" });
    }
  });

  app.get("/api/wishlist-items", async (_req, res) => {
    try {
      const items = await storage.getAllWishlistItems();
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch wishlist items" });
    }
  });

  app.get("/api/wishlist-items/member/:memberId", async (req, res) => {
    try {
      const items = await storage.getWishlistItems(req.params.memberId);
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch wishlist items" });
    }
  });

  app.post("/api/wishlist-items", async (req, res) => {
    try {
      const validated = insertWishlistItemSchema.parse(req.body);
      const item = await storage.createWishlistItem(validated);
      res.status(201).json(item);
    } catch (error) {
      res.status(400).json({ error: "Invalid wishlist item data" });
    }
  });

  app.patch("/api/wishlist-items/:id", async (req, res) => {
    try {
      const updates = insertWishlistItemSchema.partial().parse(req.body);
      const item = await storage.updateWishlistItem(req.params.id, updates);
      if (!item) {
        return res.status(404).json({ error: "Wishlist item not found" });
      }
      res.json(item);
    } catch (error) {
      res.status(400).json({ error: "Invalid update data" });
    }
  });

  app.delete("/api/wishlist-items/:id", async (req, res) => {
    try {
      const success = await storage.deleteWishlistItem(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Wishlist item not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete wishlist item" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
