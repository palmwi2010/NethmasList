import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { X, Check, Edit2 } from "lucide-react";
import { useState } from "react";

interface WishlistItemProps {
  id: string;
  itemName: string;
  notes?: string;
  onUpdate: (id: string, itemName: string, notes?: string) => void;
  onDelete: (id: string) => void;
}

export default function WishlistItem({
  id,
  itemName,
  notes,
  onUpdate,
  onDelete,
}: WishlistItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(itemName);
  const [editNotes, setEditNotes] = useState(notes || '');

  const handleSave = () => {
    if (editName.trim()) {
      onUpdate(id, editName.trim(), editNotes.trim() || undefined);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditName(itemName);
    setEditNotes(notes || '');
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <Card data-testid={`card-item-${id}`}>
        <CardContent className="p-4 space-y-3">
          <Input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="Gift name"
            data-testid={`input-item-name-${id}`}
          />
          <Textarea
            value={editNotes}
            onChange={(e) => setEditNotes(e.target.value)}
            placeholder="Add notes (optional)"
            className="resize-none"
            rows={2}
            data-testid={`input-item-notes-${id}`}
          />
          <div className="flex gap-2">
            <Button size="sm" onClick={handleSave} data-testid={`button-save-${id}`}>
              <Check className="w-4 h-4 mr-1" />
              Save
            </Button>
            <Button size="sm" variant="outline" onClick={handleCancel} data-testid={`button-cancel-${id}`}>
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="hover-elevate group" data-testid={`card-item-${id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-base mb-1 break-words" data-testid={`text-item-name-${id}`}>
              {itemName}
            </h4>
            {notes && (
              <p className="text-sm text-muted-foreground break-words" data-testid={`text-item-notes-${id}`}>
                {notes}
              </p>
            )}
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={() => setIsEditing(true)}
              data-testid={`button-edit-${id}`}
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={() => onDelete(id)}
              data-testid={`button-delete-${id}`}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
