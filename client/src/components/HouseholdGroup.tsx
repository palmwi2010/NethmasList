import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import FamilyMemberCard from "./FamilyMemberCard";
import { Users } from "lucide-react";

interface FamilyMember {
  id: string;
  name: string;
  age?: number;
  photoUrl: string;
  isChild?: boolean;
}

interface HouseholdGroupProps {
  householdName: string;
  parents: FamilyMember[];
  children?: FamilyMember[];
  onMemberClick: (id: string) => void;
}

export default function HouseholdGroup({
  householdName,
  parents,
  children,
  onMemberClick,
}: HouseholdGroupProps) {
  return (
    <Card data-testid={`card-household-${householdName.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 font-display text-xl">
          <Users className="w-5 h-5 text-primary" />
          {householdName}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          {parents.map((parent) => (
            <FamilyMemberCard
              key={parent.id}
              {...parent}
              onClick={() => onMemberClick(parent.id)}
            />
          ))}
        </div>
        
        {children && children.length > 0 && (
          <div className="pt-4 border-t">
            <p className="text-sm text-muted-foreground mb-4 font-display">Children</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {children.map((child) => (
                <FamilyMemberCard
                  key={child.id}
                  {...child}
                  isChild={true}
                  onClick={() => onMemberClick(child.id)}
                />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
