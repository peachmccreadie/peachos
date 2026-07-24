interface PeachLogoProps {
  className?: string;
}

/**
 * Small hand-drawn-style peach mark used as the app logo.
 * Also doubles as an easter-egg click target — see EasterEggs.tsx.
 */
export function PeachLogo({ className }: PeachLogoProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 14c-6 0-11 5.2-11 13 0 8 5.4 15 11 15s11-7 11-15c0-3.4-1.3-6.2-3.2-8.4"
        stroke="var(--color-peach)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="var(--color-peach)"
        fillOpacity="0.18"
      />
      <path
        d="M24 14c0-3.6 2.4-6 5-6.6"
        stroke="var(--color-sage)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M24 22c1.4-1.6 3.4-2.4 5-2"
        stroke="var(--color-gold)"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M18 24c-1 4 0 9 3 12"
        stroke="var(--color-gold)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}
