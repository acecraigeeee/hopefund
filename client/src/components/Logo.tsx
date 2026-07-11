import { useId } from "react";

export default function Logo({
  size = 36,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const grad = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="HopeFund logo"
      className={className}
    >
      <defs>
        <linearGradient id={grad} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2ba168" />
          <stop offset="1" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="15" fill={`url(#${grad})`} />
      {/* soft top sheen */}
      <path
        d="M0 15C0 6.7 6.7 0 15 0h18c8.3 0 15 6.7 15 15v3C48 10 37 6 24 6S0 10 0 18v-3Z"
        fill="white"
        opacity="0.14"
      />
      {/* sprout stem */}
      <path
        d="M24 21V12.5"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* sprout leaves */}
      <path
        d="M24 12.5C21.6 13.1 18.7 11.9 17.7 8.1C21.1 7.5 23.6 9.5 24 12.5Z"
        fill="white"
      />
      <path
        d="M24 12.5C26.4 13.1 29.3 11.9 30.3 8.1C26.9 7.5 24.4 9.5 24 12.5Z"
        fill="white"
      />
      {/* heart */}
      <path
        d="M24 39C18.8 35.7 13.4 31.1 13.4 25.1C13.4 21.1 16.4 18.3 19.8 18.3C21.8 18.3 23.3 19.4 24 21.2C24.7 19.4 26.2 18.3 28.2 18.3C31.6 18.3 34.6 21.1 34.6 25.1C34.6 31.1 29.2 35.7 24 39Z"
        fill="white"
      />
    </svg>
  );
}
