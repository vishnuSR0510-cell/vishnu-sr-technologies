import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "light" | "ghost-dark" | "ghost-light" | "ink";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-brass-400 text-ink-950 shadow-brass hover:bg-brass-300",
  light: "bg-white text-ink-950 hover:bg-paper-200",
  "ghost-dark": "border border-white/20 text-white hover:border-white/50 hover:bg-white/[0.06]",
  "ghost-light": "border border-ink-900/15 text-ink-900 hover:border-ink-900/40 hover:bg-white",
  ink: "bg-ink-900 text-white hover:bg-ink-800",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-[15px]",
};

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  /** Opens in a new tab with safe rel attributes (WhatsApp and other off-site links). */
  external?: boolean;
};

/** Link styled as a button. Pure CSS interactions, so it renders on the server. */
export function ButtonLink({ variant = "primary", size = "md", external, className, children, ...rest }: ButtonLinkProps) {
  return (
    <a
      className={cn(
        "group inline-flex select-none items-center justify-center gap-2.5 rounded-full font-medium tracking-[-0.005em]",
        "transition-[background-color,border-color,color,transform,box-shadow] duration-300 ease-premium active:scale-[0.98]",
        variants[variant],
        sizes[size],
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}

/** Arrow that nudges forward when its parent `.group` is hovered. */
export function ArrowGlyph({ className, diagonal = false }: { className?: string; diagonal?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "size-4 shrink-0 transition-transform duration-300 ease-premium",
        diagonal ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5" : "group-hover:translate-x-1",
        className,
      )}
    >
      {diagonal ? <path d="M5 11 11 5M6 5h5v5" /> : <path d="M3 8h10M9 4l4 4-4 4" />}
    </svg>
  );
}
