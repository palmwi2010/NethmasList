import WishlistItem from '../WishlistItem';

export default function WishlistItemExample() {
  return (
    <div className="p-8 bg-background max-w-md">
      <WishlistItem
        id="1"
        itemName="LEGO Star Wars Millennium Falcon"
        notes="Any version is fine!"
        onUpdate={(id, name, notes) => console.log('Update:', { id, name, notes })}
        onDelete={(id) => console.log('Delete:', id)}
      />
    </div>
  );
}
