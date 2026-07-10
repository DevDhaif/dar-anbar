export function AmbientGlow({
  className = "",
  color = "rgba(201,150,46,0.10)",
  duration = "26s",
}: {
  className?: string;
  color?: string;
  duration?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`glow-drift pointer-events-none absolute -z-10 rounded-full blur-xl ${className}`}
      style={{
        background: `radial-gradient(circle, ${color}, transparent 68%)`,
        ["--glow-dur" as string]: duration,
      }}
    />
  );
}
