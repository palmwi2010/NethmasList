import WishlistView from '../WishlistView';
import womanPhoto from '@assets/generated_images/woman_portrait_placeholder.png';
import { useState } from 'react';

export default function WishlistViewExample() {
  const [items, setItems] = useState([
    { id: '1', itemName: 'LEGO Star Wars Set', notes: 'Any version is fine!' },
    { id: '2', itemName: 'Cozy Blanket', notes: 'Preferably cream or beige' },
  ]);

  return (
    <div className="min-h-screen bg-background p-6">
      <WishlistView
        memberName="Emily"
        memberPhoto={womanPhoto}
        items={items}
        onBack={() => console.log('Back clicked')}
        onAddItem={(name, notes) => {
          setItems([...items, { id: Date.now().toString(), itemName: name, notes }]);
          console.log('Add item:', name, notes);
        }}
        onUpdateItem={(id, name, notes) => {
          setItems(items.map(item => item.id === id ? { ...item, itemName: name, notes } : item));
          console.log('Update item:', id, name, notes);
        }}
        onDeleteItem={(id) => {
          setItems(items.filter(item => item.id !== id));
          console.log('Delete item:', id);
        }}
      />
    </div>
  );
}
