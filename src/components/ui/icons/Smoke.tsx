export function Smoke({ className }: { className?: string }) {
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
      <path d="M9.5 21 C7.5 18 12.5 15 9.5 12 C6.5 9 11.5 6 9.5 3" />
      <path d="M15.5 21 C14.5 19 17 17 15.5 14.5 C14 12 16.5 10 15.5 8" />
    </svg>
  );
}
