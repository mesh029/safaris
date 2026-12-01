import { cn } from "@/lib/utils";

/** Lisa Safaris mark: sun over acacia horizon */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden
      className={cn("text-foreground", className)}
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="10"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.35"
      />
      <circle cx="20" cy="14" r="6" fill="var(--primary)" />
      <path
        d="M8 28.5c3.2-1.2 5.8-4.2 7.2-7.8.4 2.6 1.6 4.8 3.4 6.2 1.2-3.4 3.4-5.8 5.8-7 0 2.8.8 5.2 2.4 7 1.8-2.2 3.6-3.2 5.2-3.4-1 2.8-1.2 5.2-.4 7.5H8z"
        fill="currentColor"
      />
      <path
        d="M6 31.5h28"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
