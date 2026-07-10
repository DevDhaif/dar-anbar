export function SmokeMark({
  className,
  strokeWidth = 1.5,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 44"
      fill="none"
      aria-hidden="true"
      role="presentation"
    >
      <path
        className="smoke-mark-path"
        d="M12 43C7.5 37 17 33 12.5 27C8 21 16.5 17.5 12 11.5C9 7.5 12 4 12 1"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
