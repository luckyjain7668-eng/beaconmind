import Link from 'next/link';
import { MountainIcon } from 'lucide-react';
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
      <MountainIcon className="h-6 w-6 text-primary" />
      <span className="font-headline font-bold">BeaconMind</span>
    </Link>
  );
}
