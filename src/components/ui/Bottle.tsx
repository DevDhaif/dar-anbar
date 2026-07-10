export function Bottle({
  id = "bottle",
  className,
}: {
  id?: string;
  className?: string;
}) {
  const glass = `${id}-glass`;
  const liquid = `${id}-liquid`;
  const cap = `${id}-cap`;
  const glow = `${id}-glow`;
  const sheen = `${id}-sheen`;

  return (
    <svg
      className={className}
      viewBox="0 0 220 460"
      fill="none"
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <radialGradient id={glow} cx="38%" cy="42%" r="70%">
          <stop offset="0%" stopColor="#C9962E" stopOpacity="0.28" />
          <stop offset="45%" stopColor="#8A6A2C" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#0D0A08" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={glass} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#211a14" />
          <stop offset="50%" stopColor="#171310" />
          <stop offset="100%" stopColor="#0f0b09" />
        </linearGradient>
        <linearGradient id={liquid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6b4a1e" />
          <stop offset="55%" stopColor="#4a2c14" />
          <stop offset="100%" stopColor="#2a1610" />
        </linearGradient>
        <linearGradient id={cap} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e6c168" />
          <stop offset="42%" stopColor="#c9962e" />
          <stop offset="100%" stopColor="#7c5c22" />
        </linearGradient>
        <linearGradient id={sheen} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EDE6DB" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#EDE6DB" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="250" rx="150" ry="200" fill={`url(#${glow})`} />

      <rect x="86" y="14" width="48" height="52" rx="3" fill={`url(#${cap})`} />
      <rect
        x="86"
        y="14"
        width="48"
        height="52"
        rx="3"
        stroke="#f0d488"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <rect x="92" y="66" width="36" height="14" fill="#3a2c16" />

      <path
        d="M96 80 h28 c0 18 22 26 22 54 v246 c0 12 -10 20 -22 20 H96 c-12 0 -22 -8 -22 -20 V134 c0 -28 22 -36 22 -54 Z"
        fill={`url(#${glass})`}
        stroke="#8A6A2C"
        strokeOpacity="0.55"
        strokeWidth="1"
      />

      <clipPath id={`${id}-clip`}>
        <path d="M96 80 h28 c0 18 22 26 22 54 v246 c0 12 -10 20 -22 20 H96 c-12 0 -22 -8 -22 -20 V134 c0 -28 22 -36 22 -54 Z" />
      </clipPath>
      <g clipPath={`url(#${id}-clip)`}>
        <rect x="70" y="250" width="80" height="160" fill={`url(#${liquid})`} />
        <rect x="70" y="248" width="80" height="4" fill="#7a5423" opacity="0.7" />
      </g>

      <path
        d="M86 96 c-6 8 -8 22 -8 40 v210"
        stroke={`url(#${sheen})`}
        strokeWidth="3"
        strokeLinecap="round"
      />

      <line
        x1="86"
        y1="196"
        x2="134"
        y2="196"
        stroke="#C9962E"
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <path
        d="M110 214 c-2.4 3.2 2.6 4.8 0.2 8 c-2.4 3.2 2.2 5 -0.2 8"
        stroke="#C9962E"
        strokeOpacity="0.7"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
