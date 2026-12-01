// Lightweight CSS-only snowfall. Deterministic values keep SSR and client markup identical.
const FLAKES = Array.from({ length: 28 }, (_, i) => {
  const seed = (i * 37) % 100;
  return {
    left: (i * 53) % 100,
    size: 2 + (seed % 4),
    duration: 11 + (seed % 9),
    delay: -((i * 7) % 18),
    opacity: 0.25 + (seed % 5) / 10,
  };
});

export default function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="snowfall pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
