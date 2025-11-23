import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const insertFamilyMemberSchema = z.object({
  name: z.string(),
  age: z.number().nullable(),
  role: z.string(),
  householdId: z.string(),
  parentId: z.string().nullable(),
});

export const insertWishlistItemSchema = z.object({
  familyMemberId: z.string(),
  itemName: z.string(),
  notes: z.string().nullable(),
});

export type InsertFamilyMember = z.infer<typeof insertFamilyMemberSchema>;
export type FamilyMember = InsertFamilyMember & { id: string };
export type InsertWishlistItem = z.infer<typeof insertWishlistItemSchema>;
export type WishlistItem = InsertWishlistItem & { id: string };
