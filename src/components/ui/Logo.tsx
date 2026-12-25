import { cn } from "@/lib/cn";
import { site } from "@/config/site";

/** "V" monogram with a solder-pad dot, in the brand palette. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={cn("size-5", className)}>
      <path d="M4 5L12 19L20 5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" stroke="#D4A866" />
      <path d="M8.5 5L12 11.5L15.5 5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#E4E8EE" />
      <circle cx="12" cy="19" r="1.5" fill="#E4E8EE" />
    </svg>
  );
}

/** Logo tile + two-line wordmark. */
export function Logo({ className, subtitle = false }: { className?: string; subtitle?: boolean }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-ink-850 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]">
        <LogoMark />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-[-0.01em] text-white">Vishnu SR</span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-ink-300">Technologies</span>
        {subtitle && <span className="mt-3 text-xs text-ink-400">{site.tagline}</span>}
      </span>
    </span>
  );
}
