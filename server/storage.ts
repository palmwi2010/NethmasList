import { type FamilyMember, type InsertFamilyMember, type WishlistItem, type InsertWishlistItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllFamilyMembers(): Promise<FamilyMember[]>;
  getFamilyMember(id: string): Promise<FamilyMember | undefined>;
  createFamilyMember(member: InsertFamilyMember): Promise<FamilyMember>;
  
  getWishlistItems(familyMemberId: string): Promise<WishlistItem[]>;
  getAllWishlistItems(): Promise<WishlistItem[]>;
  createWishlistItem(item: InsertWishlistItem): Promise<WishlistItem>;
  updateWishlistItem(id: string, item: Partial<InsertWishlistItem>): Promise<WishlistItem | undefined>;
  deleteWishlistItem(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private familyMembers: Map<string, FamilyMember>;
  private wishlistItems: Map<string, WishlistItem>;

  constructor() {
    this.familyMembers = new Map();
    this.wishlistItems = new Map();
    this.initializeFamilyMembers();
  }

  private initializeFamilyMembers() {
    const members: InsertFamilyMember[] = [
      { name: 'Munch', role: 'adult', householdId: 'munch-david', age: null, parentId: null },
      { name: 'David', role: 'adult', householdId: 'munch-david', age: null, parentId: null },
      { name: 'Emily', role: 'adult', householdId: 'emily-harvey', age: null, parentId: null },
      { name: 'Harvey', role: 'adult', householdId: 'emily-harvey', age: null, parentId: null },
      { name: 'Bertie', role: 'child', householdId: 'emily-harvey', age: 4, parentId: null },
      { name: 'Hector', role: 'child', householdId: 'emily-harvey', age: 3, parentId: null },
      { name: 'Annie', role: 'child', householdId: 'emily-harvey', age: 1, parentId: null },
      { name: 'Jo', role: 'adult', householdId: 'jo-joss', age: null, parentId: null },
      { name: 'Joss', role: 'adult', householdId: 'jo-joss', age: null, parentId: null },
      { name: 'Jimmy', role: 'child', householdId: 'jo-joss', age: 6, parentId: null },
      { name: 'Alice', role: 'adult', householdId: 'alice-dan', age: null, parentId: null },
      { name: 'Dan', role: 'adult', householdId: 'alice-dan', age: null, parentId: null },
      { name: 'Digby', role: 'child', householdId: 'alice-dan', age: 1, parentId: null },
      { name: 'Will', role: 'adult', householdId: 'will-daisy', age: null, parentId: null },
      { name: 'Daisy', role: 'adult', householdId: 'will-daisy', age: null, parentId: null },
    ];

    members.forEach((member, index) => {
      const id = (index + 1).toString();
      this.familyMembers.set(id, { ...member, id });
    });
  }

  async getAllFamilyMembers(): Promise<FamilyMember[]> {
    return Array.from(this.familyMembers.values());
  }

  async getFamilyMember(id: string): Promise<FamilyMember | undefined> {
    return this.familyMembers.get(id);
  }

  async createFamilyMember(insertMember: InsertFamilyMember): Promise<FamilyMember> {
    const id = randomUUID();
    const member: FamilyMember = { ...insertMember, id };
    this.familyMembers.set(id, member);
    return member;
  }

  async getWishlistItems(familyMemberId: string): Promise<WishlistItem[]> {
    return Array.from(this.wishlistItems.values()).filter(
      (item) => item.familyMemberId === familyMemberId
    );
  }

  async getAllWishlistItems(): Promise<WishlistItem[]> {
    return Array.from(this.wishlistItems.values());
  }

  async createWishlistItem(insertItem: InsertWishlistItem): Promise<WishlistItem> {
    const id = randomUUID();
    const item: WishlistItem = { ...insertItem, id };
    this.wishlistItems.set(id, item);
    return item;
  }

  async updateWishlistItem(id: string, updates: Partial<InsertWishlistItem>): Promise<WishlistItem | undefined> {
    const item = this.wishlistItems.get(id);
    if (!item) return undefined;
    
    const updatedItem: WishlistItem = { ...item, ...updates };
    this.wishlistItems.set(id, updatedItem);
    return updatedItem;
  }

  async deleteWishlistItem(id: string): Promise<boolean> {
    return this.wishlistItems.delete(id);
  }
}

export const storage = new MemStorage();
