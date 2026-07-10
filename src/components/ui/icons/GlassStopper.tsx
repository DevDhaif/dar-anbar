export function GlassStopper({ className }: { className?: string }) {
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
      <polygon points="12,3 16.5,6.5 14,10 10,10 7.5,6.5" />
      <path d="M7.5 6.5 H16.5" />
      <path d="M12 3 V10" />
      <path d="M10 10 L10.5 12 V16 Q10.5 17.5 12 17.5 Q13.5 17.5 13.5 16 V12 L14 10" />
    </svg>
  );
}
