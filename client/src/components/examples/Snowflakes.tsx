import Snowflakes from '../Snowflakes';

export default function SnowflakesExample() {
  return (
    <div className="relative h-screen bg-gradient-to-b from-blue-900 to-blue-950">
      <Snowflakes />
      <div className="relative z-10 flex items-center justify-center h-full text-white">
        <p className="text-2xl font-display">Watch the snowflakes fall!</p>
      </div>
    </div>
  );
}
