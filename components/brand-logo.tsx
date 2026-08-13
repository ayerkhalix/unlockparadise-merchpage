import { cn } from '@/lib/utils'

/**
 * Unlock Paradise mark — a palm tree inside a padlock.
 * Uses currentColor so it inherits the surrounding text color.
 */
export function BrandLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('h-9 w-9', className)}
      aria-hidden="true"
    >
      {/* shackle */}
      <path d="M17 20v-4a7 7 0 0 1 14 0v4" />
      {/* body */}
      <rect x="11" y="20" width="26" height="20" rx="4" />
      {/* palm trunk */}
      <path d="M24 36v-7" />
      {/* palm fronds */}
      <path d="M24 29c-2-2-5-2.5-7-1.5M24 29c2-2 5-2.5 7-1.5M24 29c-1-2.5-3-4-5.5-4.3M24 29c1-2.5 3-4 5.5-4.3M24 29c0-2.5 0-4 0-4.8" />
    </svg>
  )
}
