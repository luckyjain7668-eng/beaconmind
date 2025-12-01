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
        viewBox="0 0 100 120"
        className="h-6 w-6"
      >
        <path
          d="M50 5 L90 30 V90 L50 115 L10 90 V30 Z"
          stroke="hsl(var(--foreground))"
          strokeWidth="3"
          fill="transparent"
          opacity="0.8"
        />
        <path
          d="M20 30 C 40 20, 60 20, 80 30"
          stroke="hsl(210 80% 70%)"
          strokeWidth="4"
          fill="transparent"
          strokeLinecap="round"
        />
        <g fill="hsl(210 80% 70%)">
            <path d="M50 40 L75 65 L25 65 Z" />
        </g>
        <g fill="hsl(210 80% 80%)">
            <path d="M25 65 L75 65 L50 95 Z" />
        </g>
        <g stroke="hsl(var(--border))" strokeWidth="2">
            <line x1="25" y1="65" x2="50" y2="40" />
            <line x1="50" y1="40" x2="75" y2="65" />
            <line x1="75" y1="65" x2="25" y2="65" />
            <line x1="25" y1="65" x2="50" y2="95" />
            <line x1="50" y1="95" x2="75" y2="65" />
        </g>
        <g fill="hsl(var(--foreground))" opacity="0.9">
          <circle cx="25" cy="65" r="5" />
          <circle cx="75" cy="65" r="5" />
          <circle cx="50" cy="95" r="5" />
          <circle cx="37.5" cy="52.5" r="5" />
          <circle cx="62.5" cy="52.5" r="5" />
        </g>
        <circle cx="50" cy="35" r="7" fill="hsl(210 80% 60%)" />
      </svg>

      <span className="font-headline font-bold">BeaconMind</span>
    </Link>
  );
}
