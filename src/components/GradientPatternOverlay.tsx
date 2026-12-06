interface GradientPatternOverlayProps {
  pattern: 'contours' | 'grid' | 'botanical' | 'orbit';
  tone?: 'dark' | 'light';
}

export function GradientPatternOverlay({
  pattern,
  tone = 'dark',
}: GradientPatternOverlayProps) {
  const strokeColor = tone === 'dark' ? '#faf9f5' : '#142218';
  const strokeOpacity = tone === 'dark' ? 0.14 : 0.1;

  if (pattern === 'grid') {
    return (
      <svg
        viewBox="0 0 320 200"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M0 40H320M0 80H320M0 120H320M0 160H320M64 0V200M128 0V200M192 0V200M256 0V200"
          stroke={strokeColor}
          strokeOpacity={strokeOpacity}
          strokeWidth="1"
        />
        <circle
          cx="256"
          cy="40"
          r="26"
          stroke={strokeColor}
          strokeOpacity={strokeOpacity * 1.4}
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (pattern === 'orbit') {
    return (
      <svg
        viewBox="0 0 320 200"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle
          cx="260"
          cy="36"
          r="52"
          stroke={strokeColor}
          strokeOpacity={strokeOpacity * 1.2}
          strokeWidth="1.2"
        />
        <circle
          cx="260"
          cy="36"
          r="92"
          stroke={strokeColor}
          strokeOpacity={strokeOpacity}
          strokeWidth="1"
        />
        <circle
          cx="260"
          cy="36"
          r="138"
          stroke={strokeColor}
          strokeOpacity={strokeOpacity * 0.75}
          strokeWidth="1"
          strokeDasharray="4 4"
        />
      </svg>
    );
  }

  if (pattern === 'botanical') {
    return (
      <svg
        viewBox="0 0 320 200"
        fill="none"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M285 18C242 26 212 58 206 102C248 96 279 64 285 18Z"
          stroke={strokeColor}
          strokeOpacity={strokeOpacity * 1.35}
          strokeWidth="1.4"
        />
        <path
          d="M206 102C236 104 265 126 276 164C238 158 212 136 206 102Z"
          stroke={strokeColor}
          strokeOpacity={strokeOpacity}
          strokeWidth="1.2"
        />
        <path
          d="M172 192C196 142 232 94 285 18"
          stroke={strokeColor}
          strokeOpacity={strokeOpacity}
          strokeWidth="1.1"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <path
        d="M-10 155C70 118 148 164 228 122C272 98 302 96 334 114"
        stroke={strokeColor}
        strokeOpacity={strokeOpacity * 1.3}
        strokeWidth="1.3"
      />
      <path
        d="M-10 124C84 82 152 132 234 86C276 62 308 62 334 78"
        stroke={strokeColor}
        strokeOpacity={strokeOpacity}
        strokeWidth="1.1"
      />
      <path
        d="M-10 92C92 48 164 98 244 48C284 24 312 28 334 42"
        stroke={strokeColor}
        strokeOpacity={strokeOpacity * 0.8}
        strokeWidth="1"
      />
    </svg>
  );
}
