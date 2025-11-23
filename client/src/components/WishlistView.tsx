import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, Plus, Gift } from "lucide-react";
import { useState } from "react";
import WishlistItem from "./WishlistItem";

interface WishlistItemData {
  id: string;
  itemName: string;
  notes?: string;
}

interface WishlistViewProps {
  memberName: string;
  memberPhoto: string;
  items: WishlistItemData[];
  onBack: () => void;
  onAddItem: (itemName: string, notes?: string) => void;
  onUpdateItem: (id: string, itemName: string, notes?: string) => void;
  onDeleteItem: (id: string) => void;
}

export default function WishlistView({
  memberName,
  memberPhoto,
  items,
  onBack,
  onAddItem,
  onUpdateItem,
  onDeleteItem,
}: WishlistViewProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemNotes, setNewItemNotes] = useState('');

  const handleAdd = () => {
    if (newItemName.trim()) {
      onAddItem(newItemName.trim(), newItemNotes.trim() || undefined);
      setNewItemName('');
      setNewItemNotes('');
      setIsAdding(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-3">
          <Avatar className="w-12 h-12 sm:w-14 sm:h-14 border-2 border-primary">
            <AvatarImage src={memberPhoto} alt={memberName} />
            <AvatarFallback className="bg-primary/10 text-primary font-display">
              {memberName.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold" data-testid="text-member-name">
              {memberName}'s Wishlist
            </h2>
            <p className="text-sm text-muted-foreground">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </p>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="font-display">Wishlist Items</span>
            {!isAdding && (
              <Button onClick={() => setIsAdding(true)} data-testid="button-add-item">
                <Plus className="w-4 h-4 mr-2" />
                Add Gift
              </Button>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {isAdding && (
            <Card className="bg-accent/5">
              <CardContent className="p-4 space-y-3">
                <Input
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="Gift name"
                  data-testid="input-new-item-name"
                />
                <Textarea
                  value={newItemNotes}
                  onChange={(e) => setNewItemNotes(e.target.value)}
                  placeholder="Add notes (optional)"
                  className="resize-none"
                  rows={2}
                  data-testid="input-new-item-notes"
                />
                <div className="flex gap-2">
                  <Button onClick={handleAdd} data-testid="button-save-new">
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsAdding(false);
                      setNewItemName('');
                      setNewItemNotes('');
                    }}
                    data-testid="button-cancel-new"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {items.length === 0 && !isAdding && (
            <div className="text-center py-12">
              <Gift className="w-16 h-16 mx-auto mb-4 text-muted-foreground/40" />
              <h3 className="font-display text-lg font-semibold mb-2">Start your wishlist magic!</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Add items you'd love to receive this Christmas
              </p>
              <Button onClick={() => setIsAdding(true)} data-testid="button-add-first">
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Gift
              </Button>
            </div>
          )}

          {items.map((item) => (
            <WishlistItem
              key={item.id}
              {...item}
              onUpdate={onUpdateItem}
              onDelete={onDeleteItem}
            />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
