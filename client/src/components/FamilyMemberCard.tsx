import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Gift } from "lucide-react";

interface FamilyMemberCardProps {
  id: string;
  name: string;
  age?: number;
  photoUrl: string;
  isChild?: boolean;
  onClick?: () => void;
}

export default function FamilyMemberCard({
  id,
  name,
  age,
  photoUrl,
  isChild = false,
  onClick,
}: FamilyMemberCardProps) {
  const size = isChild ? "w-24 h-24 sm:w-28 sm:h-28" : "w-28 h-28 sm:w-32 sm:h-32";
  
  return (
    <Card 
      className="hover-elevate active-elevate-2 cursor-pointer transition-all"
      onClick={onClick}
      data-testid={`card-member-${id}`}
    >
      <CardContent className="p-4 sm:p-6 flex flex-col items-center gap-3">
        <Avatar className={`${size} border-4 border-white dark:border-card`}>
          <AvatarImage src={photoUrl} alt={name} />
          <AvatarFallback className="text-lg font-display bg-primary/10 text-primary">
            {name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        
        <div className="text-center space-y-1">
          <h3 className="font-display font-semibold text-base sm:text-lg" data-testid={`text-name-${id}`}>
            {name}
          </h3>
          {age !== undefined && (
            <Badge variant="secondary" className="text-xs" data-testid={`badge-age-${id}`}>
              {age} {age === 1 ? 'year old' : age < 2 ? 'months old' : 'years old'}
            </Badge>
          )}
        </div>
        
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Gift className="w-3 h-3" />
          <span>View Wishlist</span>
        </div>
      </CardContent>
    </Card>
  );
}
