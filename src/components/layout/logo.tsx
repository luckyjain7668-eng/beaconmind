import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 text-lg font-semibold',
        className
      )}
      aria-label="BeaconMind Home"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 100 130"
        className="h-6 w-6 text-primary"
      >
        <path
          d="M50 0 L100 25 V75 L50 130 L0 75 V25 Z"
          stroke="hsl(var(--primary))"
          strokeWidth="8"
          fill="transparent"
          strokeLinejoin="round"
        />
        <g transform="translate(0, 10)">
          <path
            d="M50 25 L75 45 L50 65 L25 45 Z"
            fill="hsl(var(--primary) / 0.7)"
          />
          <path
            d="M50 65 L75 85 L50 105 L25 85 Z"
            fill="hsl(var(--primary) / 0.5)"
          />
          <path
            d="M25 45 L75 45 M25 85 L75 85 M25 45 L25 85 M75 45 L75 85 M50 25 L25 45 M50 25 L75 45 M50 105 L25 85 M50 105 L75 85"
            stroke="hsl(var(--border))"
            strokeWidth="3"
            fill="transparent"
          />
          <circle cx="50" cy="25" r="8" fill="hsl(var(--primary) / 0.7)" />
          <circle cx="25" cy="45" r="8" fill="hsl(var(--primary))" />
          <circle cx="75" cy="45" r="8" fill="hsl(var(--primary))" />
          <circle cx="50" cy="65" r="8" fill="hsl(var(--primary))" />
          <circle cx="25" cy="85" r="8" fill="hsl(var(--primary))" />
          <circle cx="75" cy="85" r="8" fill="hsl(var(--primary))" />
          <circle cx="50" cy="105" r="8" fill="hsl(var(--primary))" />
          <path
            d="M20 15 C 35 5, 65 5, 80 15"
            stroke="hsl(var(--primary) / 0.5)"
            strokeWidth="3"
            fill="transparent"
            strokeLinecap="round"
          />
        </g>
      </svg>
      <span className="font-headline font-bold">BeaconMind</span>
    </Link>
  );
}
