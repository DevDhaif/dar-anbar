export function Leaf({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 19 C5 12 10 5 19 5 C19 12 14 19 5 19 Z" />
      <path d="M6.5 17.5 L17.5 6.5" />
      <path d="M11 13 L8 11" />
      <path d="M13 11 L16 13" />
    </svg>
  );
}
