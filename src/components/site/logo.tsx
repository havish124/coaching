import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-8", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="academiq-mark" x1="2" y1="4" x2="38" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F46E5" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#academiq-mark)" />
      <path
        d="M20 9L29.5 29.5H25.2L23.3 25.3H16.7L14.8 29.5H10.5L20 9ZM20 15.9L17.8 21.7H22.2L20 15.9Z"
        fill="white"
      />
      <circle cx="20" cy="30.5" r="1.6" fill="white" fillOpacity="0.85" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2.5 font-extrabold tracking-tight text-foreground",
        className,
      )}
    >
      <LogoMark />
      <span className="text-lg">Academiq</span>
    </Link>
  );
}
