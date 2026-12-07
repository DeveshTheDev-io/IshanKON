interface MonogramProps {
  className?: string;
}

export function IshanKonMonogram({ className = 'w-9 h-9' }: MonogramProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ik-gold" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6BA66" />
          <stop offset="50%" stopColor="#B8822A" />
          <stop offset="100%" stopColor="#8E5F15" />
        </linearGradient>
      </defs>
      {/* Outer architectural circle arc matching the IK logo */}
      <circle cx="30" cy="32" r="22" stroke="url(#ik-gold)" strokeWidth="2.4" />
      {/* Central vertical I pillar */}
      <rect x="27.5" y="6" width="5" height="52" rx="1" fill="url(#ik-gold)" />
      {/* K upper diagonal blade */}
      <path d="M32.5 32L51 12H56.5L36.5 33.5L32.5 32Z" fill="url(#ik-gold)" />
      {/* K lower diagonal blade */}
      <path d="M32.5 31L57 54H50.5L32.5 36.5V31Z" fill="url(#ik-gold)" />
      {/* Subtle architectural dark accent chamfer on I */}
      <rect x="28.4" y="14" width="1.6" height="36" fill="#171411" opacity="0.45" />
    </svg>
  );
}
