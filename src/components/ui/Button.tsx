"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline-dark" | "outline-light" | "dark";

const variants: Record<Variant, string> = {
  primary:
    "bg-slate-blue text-charcoal hover:bg-slate-blue-light shadow-[0_10px_30px_-12px_rgb(148_163_184/0.6)]",
  "outline-dark": "border border-white/20 text-white hover:border-slate-blue hover:bg-white/5",
  "outline-light": "border border-charcoal/15 text-charcoal hover:border-charcoal/40 hover:bg-mist",
  dark: "bg-charcoal text-white hover:bg-charcoal-raised",
};

type ButtonLinkProps = HTMLMotionProps<"a"> & { variant?: Variant; external?: boolean };

/** Animated link styled as a button (used for WhatsApp and in-page links). */
export function ButtonLink({ variant = "primary", external, className, children, ...rest }: ButtonLinkProps) {
  return (
    <motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold tracking-[0.1px] transition-colors duration-300",
        variants[variant],
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </motion.a>
  );
}

/** Arrow glyph from the Figma "Get a Quote" button (node 2:26). */
export function ArrowGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true" className={cn("size-[18px] transition-transform duration-300 group-hover:translate-x-0.5", className)}>
      <path d="M12.1313 9.75H3V8.25H12.1313L7.93125 4.05L9 3L15 9L9 15L7.93125 13.95L12.1313 9.75Z" fill="currentColor" />
    </svg>
  );
}
