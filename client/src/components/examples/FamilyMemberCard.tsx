import FamilyMemberCard from '../FamilyMemberCard';
import womanPhoto from '@assets/generated_images/woman_portrait_placeholder.png';

export default function FamilyMemberCardExample() {
  return (
    <div className="p-8 bg-background">
      <FamilyMemberCard
        id="1"
        name="Emily Palmer"
        photoUrl={womanPhoto}
        onClick={() => console.log('Emily clicked')}
      />
    </div>
  );
}
