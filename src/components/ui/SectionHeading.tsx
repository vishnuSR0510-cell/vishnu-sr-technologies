import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type Tone = "light" | "dark";

/** Mono label with an index, e.g. "01 — About". */
export function Eyebrow({
  children,
  index,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  index?: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em]",
        tone === "dark" ? "text-ink-300" : "text-ink-500",
        className,
      )}
    >
      {index && <span className={tone === "dark" ? "text-brass-400" : "text-brass-700"}>{index}</span>}
      <span aria-hidden="true" className="h-px w-6 bg-current opacity-50" />
      {children}
    </p>
  );
}

/** Italic serif accent used for one word or phrase inside a headline. */
export function Accent({ children, tone = "light" }: { children: React.ReactNode; tone?: Tone }) {
  return (
    <span className={cn("font-serif font-normal italic tracking-[-0.01em]", tone === "dark" ? "text-brass-300" : "text-brass-700")}>
      {children}
    </span>
  );
}

type Props = {
  eyebrow: string;
  index?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  align?: "left" | "split";
};

/**
 * Section heading. `split` puts the subtitle in a second column on large
 * screens: an editorial layout that avoids the centred-template look.
 */
export function SectionHeading({ eyebrow, index, title, subtitle, tone = "light", id, className, align = "left" }: Props) {
  const dark = tone === "dark";
  return (
    <Reveal
      className={cn(
        align === "split" ? "grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16" : "max-w-3xl",
        className,
      )}
    >
      <div>
        <Eyebrow index={index} tone={tone}>
          {eyebrow}
        </Eyebrow>
        <h2
          id={id}
          className={cn(
            "mt-5 text-balance font-display text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl lg:text-[56px]",
            dark ? "text-white" : "text-ink-950",
          )}
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p
          className={cn(
            "max-w-xl text-pretty text-base leading-relaxed sm:text-lg",
            align === "left" && "mt-5",
            dark ? "text-ink-300" : "text-ink-500",
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
