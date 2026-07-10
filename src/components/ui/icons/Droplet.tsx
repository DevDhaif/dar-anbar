export function Droplet({ className }: { className?: string }) {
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
      <path d="M12 3 C12 3 6.5 10 6.5 14.5 C6.5 18 9 20.5 12 20.5 C15 20.5 17.5 18 17.5 14.5 C17.5 10 12 3 12 3 Z" />
      <path d="M9.5 16.5 C9 15 10 13.5 11.5 13" />
    </svg>
  );
}
