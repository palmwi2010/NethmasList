import HouseholdGroup from '../HouseholdGroup';
import womanPhoto from '@assets/generated_images/woman_portrait_placeholder.png';
import manPhoto from '@assets/generated_images/man_portrait_placeholder.png';
import boyPhoto from '@assets/generated_images/young_boy_portrait.png';
import toddlerPhoto from '@assets/generated_images/toddler_boy_portrait.png';
import babyGirlPhoto from '@assets/generated_images/baby_girl_portrait.png';

export default function HouseholdGroupExample() {
  return (
    <div className="p-8 bg-background max-w-2xl">
      <HouseholdGroup
        householdName="Emily & Harvey"
        parents={[
          { id: '1', name: 'Emily', photoUrl: womanPhoto },
          { id: '2', name: 'Harvey', photoUrl: manPhoto },
        ]}
        children={[
          { id: '3', name: 'Bertie', age: 4, photoUrl: boyPhoto, isChild: true },
          { id: '4', name: 'Hector', age: 3, photoUrl: toddlerPhoto, isChild: true },
          { id: '5', name: 'Annie', age: 1, photoUrl: babyGirlPhoto, isChild: true },
        ]}
        onMemberClick={(id) => console.log('Member clicked:', id)}
      />
    </div>
  );
}
