import type { ReactNode } from "react";

const artwork = (accentColor = "currentColor") => ({
  software: (
    <g>
      <rect x="8" y="12" width="48" height="40" rx="6" fill="currentColor" fillOpacity=".1" />
      <path d="M8 22h48M15 17h1m4 0h1m4 0h1M23 30l-6 6 6 6m18-12 6 6-6 6" />
      <path className="text-yellow-500" stroke={accentColor} d="m35 29-6 14" />
    </g>
  ),
  web: (
    <g>
      <rect x="8" y="10" width="48" height="36" rx="6" fill="currentColor" fillOpacity=".1" />
      <path d="M8 20h48M15 15h1m4 0h1m4 0h1M32 46v8m-10 0h20" />
      <rect x="15" y="26" width="14" height="13" rx="2" className="text-yellow-500" stroke={accentColor} />
      <path d="M35 28h13m-13 5h13m-13 5h8" />
    </g>
  ),
  mobile: (
    <g>
      <rect x="18" y="6" width="28" height="52" rx="6" fill="currentColor" fillOpacity=".1" />
      <path d="M28 12h8M19 49h26" />
      <rect x="24" y="20" width="7" height="7" rx="1.5" />
      <rect x="33" y="20" width="7" height="7" rx="1.5" className="text-yellow-500" stroke={accentColor} />
      <rect x="24" y="32" width="7" height="7" rx="1.5" />
      <rect x="33" y="32" width="7" height="7" rx="1.5" />
      <path d="M30 54h4" />
    </g>
  ),
  ecommerce: (
    <g>
      <path d="M17 21h30a4 4 0 0 1 4 4l3 24a5 5 0 0 1-5 6H15a5 5 0 0 1-5-6l3-24a4 4 0 0 1 4-4Z" fill="currentColor" fillOpacity=".1" />
      <path d="M24 25v-9a8 8 0 0 1 16 0v9" />
      <circle cx="32" cy="39" r="9" />
      <path className="text-yellow-500" stroke={accentColor} d="m28 39 3 3 5-6" />
    </g>
  ),
  design: (
    <g>
      <rect x="8" y="10" width="48" height="44" rx="6" fill="currentColor" fillOpacity=".1" />
      <path d="M8 20h48M15 15h1m4 0h1m4 0h1m-7 26c5-7 10-10 22-10" />
      <circle cx="19" cy="41" r="2.5" fill="currentColor" />
      <circle cx="41" cy="31" r="2.5" fill="currentColor" />
      <path className="text-yellow-500" stroke={accentColor} d="m36 44 8-3 5 5-3 8m-2-13 2-7 10 10-7 2" />
    </g>
  ),
  marketing: (
    <g>
      <rect x="8" y="11" width="48" height="43" rx="6" fill="currentColor" fillOpacity=".1" />
      <path d="M8 21h48M15 16h1m4 0h1m4 0h1M17 46V30m0 16h30" />
      <path d="m22 40 7-7 6 4 11-10" className="text-yellow-500" stroke={accentColor} />
      <path d="M40 27h6v6" className="text-yellow-500" stroke={accentColor} />
    </g>
  ),
} satisfies Record<string, ReactNode>);

export type ServiceIconName = keyof ReturnType<typeof artwork>;

export function ServiceIcon({
  name,
  size = 64,
  color,
  accentColor,
}: {
  name: ServiceIconName;
  size?: number;
  color?: string;
  accentColor?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      color={color}
      stroke={color ?? "currentColor"}
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="block shrink-0 text-primary motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
    >
      {artwork(accentColor)[name]}
    </svg>
  );
}
