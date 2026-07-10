export function Flame({ className }: { className?: string }) {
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
      <path d="M12 3 C12 3 7.5 9 7.5 14 C7.5 17.3 9.5 19.5 12 19.5 C14.5 19.5 16.5 17.3 16.5 14 C16.5 9 12 3 12 3 Z" />
      <path d="M12 8.5 C12 8.5 10 11 10 13.5 C10 15 11 16 12 16 C13 16 14 15 14 13.5 C14 11 12 8.5 12 8.5 Z" />
    </svg>
  );
}
