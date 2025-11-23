import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import Hero from "@/components/Hero";
import HouseholdGroup from "@/components/HouseholdGroup";
import WishlistView from "@/components/WishlistView";
import Snowflakes from "@/components/Snowflakes";
import type { FamilyMember, WishlistItem } from "@shared/schema";
import womanPhoto1 from '@assets/generated_images/woman_portrait_placeholder.png';
import manPhoto1 from '@assets/generated_images/man_portrait_placeholder.png';
import youngBoyPhoto from '@assets/generated_images/young_boy_portrait.png';
import toddlerBoyPhoto from '@assets/generated_images/toddler_boy_portrait.png';
import babyGirlPhoto from '@assets/generated_images/baby_girl_portrait.png';
import babyBoyPhoto from '@assets/generated_images/baby_boy_portrait.png';

const photoMap: Record<string, string> = {
  '1': womanPhoto1,
  '2': manPhoto1,
  '3': womanPhoto1,
  '4': manPhoto1,
  '5': youngBoyPhoto,
  '6': toddlerBoyPhoto,
  '7': babyGirlPhoto,
  '8': womanPhoto1,
  '9': manPhoto1,
  '10': babyBoyPhoto,
  '11': womanPhoto1,
  '12': manPhoto1,
  '13': babyBoyPhoto,
  '14': manPhoto1,
  '15': womanPhoto1,
};

export default function Home() {
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

  const { data: familyMembers = [], isLoading: loadingMembers } = useQuery<FamilyMember[]>({
    queryKey: ['/api/family-members'],
  });

  const { data: wishlistItems = [], isLoading: loadingItems } = useQuery<WishlistItem[]>({
    queryKey: ['/api/wishlist-items'],
  });

  const createItemMutation = useMutation({
    mutationFn: async (item: { familyMemberId: string; itemName: string; notes: string | null }) => {
      return apiRequest('/api/wishlist-items', {
        method: 'POST',
        body: JSON.stringify(item),
        headers: { 'Content-Type': 'application/json' },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/wishlist-items'] });
    },
  });

  const updateItemMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: { itemName: string; notes: string | null } }) => {
      return apiRequest(`/api/wishlist-items/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/wishlist-items'] });
    },
  });

  const deleteItemMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest(`/api/wishlist-items/${id}`, {
        method: 'DELETE',
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/wishlist-items'] });
    },
  });

  const selectedMember = selectedMemberId
    ? familyMembers.find(m => m.id === selectedMemberId)
    : null;

  const selectedMemberItems = selectedMemberId
    ? wishlistItems.filter(item => item.familyMemberId === selectedMemberId)
    : [];

  const households = [
    {
      id: 'munch-david',
      name: 'Munch & David',
    },
    {
      id: 'emily-harvey',
      name: 'Emily & Harvey',
    },
    {
      id: 'jo-joss',
      name: 'Jo & Joss',
    },
    {
      id: 'alice-dan',
      name: 'Alice & Dan',
    },
    {
      id: 'will-daisy',
      name: 'Will & Daisy',
    },
  ];

  const getHouseholdData = (householdId: string) => {
    const members = familyMembers.filter(m => m.householdId === householdId);
    const parents = members.filter(m => m.role === 'adult').map(m => ({
      id: m.id,
      name: m.name,
      age: m.age ?? undefined,
      photoUrl: photoMap[m.id] || womanPhoto1,
    }));
    const children = members.filter(m => m.role === 'child').map(m => ({
      id: m.id,
      name: m.name,
      age: m.age ?? undefined,
      photoUrl: photoMap[m.id] || youngBoyPhoto,
      isChild: true,
    }));
    return { parents, children };
  };

  const handleAddItem = (itemName: string, notes?: string) => {
    if (selectedMemberId) {
      createItemMutation.mutate({
        familyMemberId: selectedMemberId,
        itemName,
        notes: notes || null,
      });
    }
  };

  const handleUpdateItem = (id: string, itemName: string, notes?: string) => {
    updateItemMutation.mutate({
      id,
      data: { itemName, notes: notes || null },
    });
  };

  const handleDeleteItem = (id: string) => {
    deleteItemMutation.mutate(id);
  };

  if (loadingMembers || loadingItems) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-display mb-2">Loading Nethmas...</div>
          <div className="text-muted-foreground">Preparing your Christmas wishlists</div>
        </div>
      </div>
    );
  }

  if (selectedMember) {
    return (
      <div className="min-h-screen bg-background">
        <Snowflakes />
        <div className="container mx-auto px-4 py-8">
          <WishlistView
            memberName={selectedMember.name}
            memberPhoto={photoMap[selectedMember.id] || womanPhoto1}
            items={selectedMemberItems.map(item => ({
              id: item.id,
              itemName: item.itemName,
              notes: item.notes ?? undefined,
            }))}
            onBack={() => setSelectedMemberId(null)}
            onAddItem={handleAddItem}
            onUpdateItem={handleUpdateItem}
            onDeleteItem={handleDeleteItem}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Snowflakes />
      <Hero />
      
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4" data-testid="text-family-title">
            Our Family
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Click on any family member to view and manage their Christmas wishlist
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {households.map((household) => {
            const { parents, children } = getHouseholdData(household.id);
            return (
              <HouseholdGroup
                key={household.id}
                householdName={household.name}
                parents={parents}
                children={children}
                onMemberClick={setSelectedMemberId}
              />
            );
          })}
        </div>
      </div>

      <footer className="border-t mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p className="font-script text-xl mb-2">Merry Christmas from Netherwood!</p>
          <p>Palmer Family Christmas 2025</p>
        </div>
      </footer>
    </div>
  );
}
