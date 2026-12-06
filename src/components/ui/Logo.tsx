import { cn } from "@/lib/cn";

/** Logo mark exported from the Figma header (node 2:7), recoloured to the brand palette. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-6", className)}
    >
      <path d="M4 5L12 19L20 5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" stroke="#94A3B8" />
      <path d="M8.5 5L12 11.5L15.5 5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#E2E8F0" />
      <path
        d="M10.5 19C10.5 19.8279 11.1721 20.5 12 20.5C12.8279 20.5 13.5 19.8279 13.5 19C13.5 18.1721 12.8279 17.5 12 17.5C11.1721 17.5 10.5 18.1721 10.5 19Z"
        fill="#E2E8F0"
      />
    </svg>
  );
}

/** Logo tile + wordmark, as laid out in the Figma header. */
export function Logo({ className, subtitle = false }: { className?: string; subtitle?: boolean }) {
  return (
    <span className={cn("flex items-center gap-4", className)}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-charcoal-line bg-charcoal-raised shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]">
        <LogoMark />
      </span>
      <span className="flex flex-col">
        <span className="font-display text-[15px] font-semibold leading-6 tracking-[0.4px] text-white sm:text-base">
          VISHNU SR TECHNOLOGIES
        </span>
        {subtitle && (
          <span className="text-xs tracking-wide text-slate-blue">Technology • Innovation • Digital Growth</span>
        )}
      </span>
    </span>
  );
}
