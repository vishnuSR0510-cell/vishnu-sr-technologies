import Image from "next/image";
import type { Service } from "@/config/services";
import { serviceMessage, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { ArrowGlyph } from "./ui/Button";

type Props = {
  service: Service;
  index: number;
  tone: "dark" | "light";
  /** Larger card: taller image and features in two columns. */
  featured?: boolean;
  /** `sizes` hint for the image, matching the card's grid width. */
  sizes: string;
  className?: string;
};

export function ServiceCard({ service, index, tone, featured = false, sizes, className }: Props) {
  const Icon = service.icon;
  const dark = tone === "dark";
  const titleId = `svc-${service.id}`;

  return (
    <article
      id={service.id}
      aria-labelledby={titleId}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border transition-[transform,box-shadow,border-color] duration-500 ease-premium hover:-translate-y-1.5",
        dark
          ? "border-white/[0.08] bg-ink-900 hover:border-brass-400/40 hover:shadow-[var(--shadow-deep)]"
          : "border-ink-900/[0.07] bg-white shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)]",
        className,
      )}
    >
      <div className={cn("relative overflow-hidden", featured ? "aspect-[16/10]" : "aspect-[16/11]")}>
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          placeholder="blur"
          sizes={sizes}
          className="object-cover transition-transform duration-[1.2s] ease-premium group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 bg-gradient-to-t",
            dark ? "from-ink-900 via-ink-900/20 to-transparent" : "from-ink-950/50 via-transparent to-transparent",
          )}
        />
        <div className="absolute inset-x-5 top-5 flex items-center justify-between">
          <span className="rounded-full border border-white/20 bg-ink-950/50 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-white backdrop-blur-md">
            {String(index).padStart(2, "0")}
          </span>
          <span className="flex size-10 items-center justify-center rounded-full bg-white/90 text-ink-950 backdrop-blur transition-transform duration-500 ease-premium group-hover:rotate-[-8deg] group-hover:scale-105">
            <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className={cn("flex flex-1 flex-col p-6 sm:p-7", featured && "lg:p-8")}>
        <h3
          id={titleId}
          className={cn(
            "font-display font-semibold tracking-[-0.025em]",
            featured ? "text-2xl" : "text-xl",
            dark ? "text-white" : "text-ink-950",
          )}
        >
          {service.title}
        </h3>
        <p className={cn("mt-3 text-[15px] leading-relaxed", dark ? "text-ink-300" : "text-ink-500")}>{service.description}</p>

        <ul
          aria-label={`${service.title} includes`}
          className={cn(
            "mt-6 grid gap-x-6 gap-y-2.5 border-t pt-6 text-sm",
            featured && "sm:grid-cols-2",
            dark ? "border-white/[0.08] text-ink-200" : "border-ink-900/[0.07] text-ink-600",
          )}
        >
          {service.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5">
              <span aria-hidden="true" className={cn("mt-[7px] size-1.5 shrink-0 rotate-45", dark ? "bg-brass-400" : "bg-brass-500")} />
              {f}
            </li>
          ))}
        </ul>

        <a
          href={whatsappLink(serviceMessage(service.enquiryName))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${service.title} on WhatsApp (opens in a new tab)`}
          className={cn(
            "group/cta mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold transition-colors duration-300",
            dark ? "text-brass-300 hover:text-brass-200" : "text-ink-950 hover:text-brass-700",
          )}
        >
          <span className="relative">
            Enquire about this service
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-premium group-hover/cta:scale-x-100"
            />
          </span>
          <ArrowGlyph diagonal className="group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
        </a>
      </div>
    </article>
  );
}
