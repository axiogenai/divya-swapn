import type { SVGProps } from 'react';

/** Divyaswapn Foundation white/lime cupped-hands + sprout mark matching target 1:1 image */
export function DivyaswapnLogoMark({ className }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top warm gold seed/sun */}
      <circle cx="24" cy="9" r="3.4" fill="#d9a12b" />
      {/* Center sprout leaves */}
      <path
        d="M24 12.5C21.6 15.8 21.4 19.8 24 23.2C26.6 19.8 26.4 15.8 24 12.5Z"
        fill="#b2dc52"
      />
      <path
        d="M23.5 23.5C18.5 22.8 14.8 19.8 13.2 15.5C17.8 15.3 21.6 18.1 23.5 23.5Z"
        fill="#ffffff"
      />
      <path
        d="M24.5 23.5C29.5 22.8 33.2 19.8 34.8 15.5C30.2 15.3 26.4 18.1 24.5 23.5Z"
        fill="#ffffff"
      />
      {/* Cupped protective hands */}
      <path
        d="M8.5 23C8.5 31 14 38 22.8 40.5V35.5C17.2 33.2 13.8 28.4 13.5 23H8.5Z"
        fill="#ffffff"
      />
      <path
        d="M39.5 23C39.5 31 34 38 25.2 40.5V35.5C30.8 33.2 34.2 28.4 34.5 23H39.5Z"
        fill="#ffffff"
      />
    </svg>
  );
}

/** Smooth organic wave divider with subtle olive-moss botanical accent edge */
export function OrganicWave({
  fill = '#f8f6ef',
  flip = false,
  withAccent = false,
  className = '',
}: {
  fill?: string;
  flip?: boolean;
  withAccent?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 104"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className={`block w-full h-12 sm:h-16 md:h-24 ${flip ? 'rotate-180' : ''}`}
      >
        {withAccent && (
          <path
            d="M0 44C260 6 580 12 940 54C1165 80 1330 70 1440 30V104H0V44Z"
            fill="#477a32"
            fillOpacity="0.45"
          />
        )}
        <path
          d="M0 40C280 0 620 4 980 58C1180 86 1335 82 1440 42V104H0V40Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

/** Subtle matte botanical leaf accent for dark forest corners */
export function BotanicalLeafCorner({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M8 172C18 104 66 50 152 24C140 96 88 150 8 172Z"
        fill="#245331"
        fillOpacity="0.72"
      />
      <path
        d="M10 170C58 118 102 74 148 26"
        stroke="#578b44"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M0 116C20 72 56 42 100 32C82 74 48 102 0 116Z"
        fill="#326b3f"
        fillOpacity="0.6"
      />
    </svg>
  );
}
