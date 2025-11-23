import { useState } from "react";
import Hero from "@/components/Hero";
import HouseholdGroup from "@/components/HouseholdGroup";
import WishlistView from "@/components/WishlistView";
import Snowflakes from "@/components/Snowflakes";
import womanPhoto1 from '@assets/generated_images/woman_portrait_placeholder.png';
import manPhoto1 from '@assets/generated_images/man_portrait_placeholder.png';
import youngBoyPhoto from '@assets/generated_images/young_boy_portrait.png';
import toddlerBoyPhoto from '@assets/generated_images/toddler_boy_portrait.png';
import babyGirlPhoto from '@assets/generated_images/baby_girl_portrait.png';
import babyBoyPhoto from '@assets/generated_images/baby_boy_portrait.png';

interface WishlistItem {
  id: string;
  itemName: string;
  notes?: string;
}

interface FamilyMember {
  id: string;
  name: string;
  age?: number;
  photoUrl: string;
  isChild?: boolean;
  householdId: string;
}

export default function Home() {
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [wishlists, setWishlists] = useState<Record<string, WishlistItem[]>>({});

  const familyMembers: FamilyMember[] = [
    { id: '1', name: 'Munch', photoUrl: womanPhoto1, householdId: 'munch-david' },
    { id: '2', name: 'David', photoUrl: manPhoto1, householdId: 'munch-david' },
    { id: '3', name: 'Emily', photoUrl: womanPhoto1, householdId: 'emily-harvey' },
    { id: '4', name: 'Harvey', photoUrl: manPhoto1, householdId: 'emily-harvey' },
    { id: '5', name: 'Bertie', age: 4, photoUrl: youngBoyPhoto, isChild: true, householdId: 'emily-harvey' },
    { id: '6', name: 'Hector', age: 3, photoUrl: toddlerBoyPhoto, isChild: true, householdId: 'emily-harvey' },
    { id: '7', name: 'Annie', age: 1, photoUrl: babyGirlPhoto, isChild: true, householdId: 'emily-harvey' },
    { id: '8', name: 'Jo', photoUrl: womanPhoto1, householdId: 'jo-joss' },
    { id: '9', name: 'Joss', photoUrl: manPhoto1, householdId: 'jo-joss' },
    { id: '10', name: 'Jimmy', age: 6, photoUrl: babyBoyPhoto, isChild: true, householdId: 'jo-joss' },
    { id: '11', name: 'Alice', photoUrl: womanPhoto1, householdId: 'alice-dan' },
    { id: '12', name: 'Dan', photoUrl: manPhoto1, householdId: 'alice-dan' },
    { id: '13', name: 'Digby', age: 1, photoUrl: babyBoyPhoto, isChild: true, householdId: 'alice-dan' },
    { id: '14', name: 'Will', photoUrl: manPhoto1, householdId: 'will-daisy' },
    { id: '15', name: 'Daisy', photoUrl: womanPhoto1, householdId: 'will-daisy' },
  ];

  const households = [
    {
      id: 'munch-david',
      name: 'Munch & David',
      parents: familyMembers.filter(m => ['1', '2'].includes(m.id)),
      children: [],
    },
    {
      id: 'emily-harvey',
      name: 'Emily & Harvey',
      parents: familyMembers.filter(m => ['3', '4'].includes(m.id)),
      children: familyMembers.filter(m => ['5', '6', '7'].includes(m.id)),
    },
    {
      id: 'jo-joss',
      name: 'Jo & Joss',
      parents: familyMembers.filter(m => ['8', '9'].includes(m.id)),
      children: familyMembers.filter(m => ['10'].includes(m.id)),
    },
    {
      id: 'alice-dan',
      name: 'Alice & Dan',
      parents: familyMembers.filter(m => ['11', '12'].includes(m.id)),
      children: familyMembers.filter(m => ['13'].includes(m.id)),
    },
    {
      id: 'will-daisy',
      name: 'Will & Daisy',
      parents: familyMembers.filter(m => ['14', '15'].includes(m.id)),
      children: [],
    },
  ];

  const selectedMember = selectedMemberId
    ? familyMembers.find(m => m.id === selectedMemberId)
    : null;

  const handleAddItem = (memberId: string, itemName: string, notes?: string) => {
    const newItem: WishlistItem = {
      id: Date.now().toString(),
      itemName,
      notes,
    };
    setWishlists(prev => ({
      ...prev,
      [memberId]: [...(prev[memberId] || []), newItem],
    }));
  };

  const handleUpdateItem = (memberId: string, itemId: string, itemName: string, notes?: string) => {
    setWishlists(prev => ({
      ...prev,
      [memberId]: (prev[memberId] || []).map(item =>
        item.id === itemId ? { ...item, itemName, notes } : item
      ),
    }));
  };

  const handleDeleteItem = (memberId: string, itemId: string) => {
    setWishlists(prev => ({
      ...prev,
      [memberId]: (prev[memberId] || []).filter(item => item.id !== itemId),
    }));
  };

  if (selectedMember) {
    return (
      <div className="min-h-screen bg-background">
        <Snowflakes />
        <div className="container mx-auto px-4 py-8">
          <WishlistView
            memberName={selectedMember.name}
            memberPhoto={selectedMember.photoUrl}
            items={wishlists[selectedMember.id] || []}
            onBack={() => setSelectedMemberId(null)}
            onAddItem={(name, notes) => handleAddItem(selectedMember.id, name, notes)}
            onUpdateItem={(id, name, notes) => handleUpdateItem(selectedMember.id, id, name, notes)}
            onDeleteItem={(id) => handleDeleteItem(selectedMember.id, id)}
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
          {households.map((household) => (
            <HouseholdGroup
              key={household.id}
              householdName={household.name}
              parents={household.parents}
              children={household.children}
              onMemberClick={setSelectedMemberId}
            />
          ))}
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
