export function OudChip({ className }: { className?: string }) {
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
      <polygon points="3.5,12 9,4 18,6.5 20,15 11,20.5" />
      <path d="M8 9 L15 10.5" />
      <path d="M10 15 L16 14.5" />
    </svg>
  );
}
