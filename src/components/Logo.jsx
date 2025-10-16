import React from "react";

export function LogoMark({ size = 28, className = "" }) {
  const id = "wyGrad";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="WatchYou logo"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>
      {/* Shield base */}
      <path
        d="M24 4c5 3 10 4 16 4v15c0 10-7 16-16 21-9-5-16-11-16-21V8c6 0 11-1 16-4Z"
        fill={`url(#${id})`}
      />
      {/* Eye */}
      <circle cx="24" cy="21" r="7" fill="white" opacity="0.95" />
      <circle cx="24" cy="21" r="3.2" fill="#111827" />
      {/* Subtle highlight */}
      <circle cx="26" cy="19.5" r="1.2" fill="#ffffff" opacity="0.9" />
    </svg>
  );
}

export default function LogoFull({ size = 28 }) {
  return (
    <div className="flex items-center gap-2">
      <LogoMark size={size} />
      <span className="font-display text-lg font-semibold">
        <span className="">WatchYou</span>
        <span className="text-muted-foreground"> Services</span>
      </span>
    </div>
  );
}
