import heroImage from '@assets/generated_images/christmas_decorated_house_hero.png';

export default function Hero() {
  return (
    <div className="relative w-full h-[60vh] min-h-[400px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
      </div>
      
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 sm:px-6">
        <h1 className="font-script text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-4 drop-shadow-lg" data-testid="text-title">
          Nethmas
        </h1>
        <p className="font-display text-xl sm:text-2xl md:text-3xl text-white/95 mb-8 drop-shadow-md" data-testid="text-subtitle">
          The Palmer Family Christmas 2025
        </p>
        <p className="text-base sm:text-lg text-white/90 max-w-2xl drop-shadow-md">
          Share your holiday wishes with the family at Netherwood
        </p>
      </div>
    </div>
  );
}
