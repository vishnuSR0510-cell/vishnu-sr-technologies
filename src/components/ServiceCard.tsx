"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import type { Service } from "@/config/services";
import { serviceMessage, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { staggerChild } from "./ui/Reveal";
import { ArrowGlyph } from "./ui/Button";

type Props = {
  service: Service;
  index: number;
  tone: "digital" | "electronics";
  className?: string;
  /** Card spans a wide grid column, so long feature lists can use two columns. */
  wide?: boolean;
};

/** Decorative pattern in the card header: UI wireframe for digital, PCB traces for electronics. */
function CardPattern({ tone }: { tone: Props["tone"] }) {
  if (tone === "digital") {
    return (
      <svg aria-hidden="true" viewBox="0 0 320 120" preserveAspectRatio="xMaxYMid slice" className="absolute inset-y-0 right-0 h-full w-3/4">
        <g fill="none" stroke="#171d22" strokeOpacity="0.09">
          <rect x="150" y="18" width="190" height="110" rx="10" />
          <path d="M150 38 H340" />
          <rect x="166" y="52" width="60" height="40" rx="5" />
          <rect x="236" y="52" width="86" height="8" rx="4" />
          <rect x="236" y="68" width="64" height="8" rx="4" />
          <rect x="236" y="84" width="74" height="8" rx="4" />
        </g>
        <g fill="#171d22" fillOpacity="0.09">
          <circle cx="162" cy="28" r="3" /><circle cx="172" cy="28" r="3" /><circle cx="182" cy="28" r="3" />
        </g>
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 320 120" preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 h-full w-full">
      <g fill="none" stroke="#94a3b8" strokeOpacity="0.22" strokeWidth="1.5">
        <path d="M140 0 V30 H190 V60 H260" />
        <path d="M170 120 V90 H230 V70 H320" />
        <path d="M220 0 V20 H300 V45" />
        <path d="M120 120 V100 H150" />
        <path d="M260 120 V100 H320" />
      </g>
      <g fill="#94a3b8" fillOpacity="0.35">
        <circle cx="260" cy="60" r="4" /><circle cx="150" cy="100" r="4" /><circle cx="300" cy="45" r="4" /><circle cx="140" cy="30" r="3" />
      </g>
      <rect x="236" y="76" width="34" height="26" rx="3" fill="#94a3b8" fillOpacity="0.12" stroke="#94a3b8" strokeOpacity="0.3" />
    </svg>
  );
}

export function ServiceCard({ service, index, tone, className, wide = false }: Props) {
  const Icon = service.icon;
  const dark = tone === "electronics";
  const titleId = `svc-${service.id}`;

  return (
    <motion.article
      variants={staggerChild}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      aria-labelledby={titleId}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border transition-[border-color,box-shadow] duration-500",
        dark
          ? "border-white/10 bg-charcoal-raised hover:border-slate-blue/50 hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)]"
          : "border-charcoal/[0.08] bg-white hover:border-slate-blue/70 hover:shadow-[0_30px_60px_-30px_rgb(23_29_34/0.35)]",
        className,
      )}
    >
      <div className={cn("relative h-28 overflow-hidden border-b", dark ? "border-white/10 bg-charcoal-deep" : "border-charcoal/[0.06] bg-mist")}>
        <CardPattern tone={tone} />
        <div className="relative flex h-full items-center justify-between px-6">
          <span
            className={cn(
              "flex size-12 items-center justify-center rounded-xl transition-all duration-500 group-hover:scale-105",
              dark
                ? "bg-slate-blue/15 text-slate-blue-light ring-1 ring-slate-blue/30 group-hover:bg-slate-blue group-hover:text-charcoal"
                : "bg-white text-charcoal shadow-sm ring-1 ring-charcoal/10 group-hover:bg-charcoal group-hover:text-slate-blue-light",
            )}
          >
            <Icon className="size-[22px]" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p aria-hidden="true" className={cn("mb-2 font-display text-xs font-semibold tabular-nums tracking-[0.2em]", dark ? "text-slate-blue" : "text-slate-blue-dark")}>
          {String(index).padStart(2, "0")}
        </p>
        <h4 id={titleId} className={cn("font-display text-lg font-semibold leading-snug", dark ? "text-white" : "text-charcoal")}>
          {service.title}
        </h4>
        <p className={cn("mt-2.5 text-sm leading-relaxed", dark ? "text-slate-blue-light/75" : "text-charcoal/65")}>
          {service.description}
        </p>
        <ul className={cn("mt-5 grid gap-2", wide && service.features.length > 5 && "sm:grid-cols-2 sm:gap-x-4")}>
          {service.features.map((f) => (
            <li key={f} className={cn("flex items-start gap-2 text-[13px]", dark ? "text-slate-blue-light" : "text-charcoal/80")}>
              <Check className={cn("mt-0.5 size-3.5 shrink-0", dark ? "text-slate-blue" : "text-slate-blue-dark")} aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        <div className={cn("mt-auto pt-6")}>
          <a
            href={whatsappLink(serviceMessage(service.enquiryName))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire now about ${service.title} on WhatsApp (opens in a new tab)`}
            className={cn(
              "inline-flex w-full items-center justify-between rounded-lg border px-4 py-3 text-sm font-semibold transition-colors duration-300",
              dark
                ? "border-white/10 text-white hover:border-slate-blue hover:bg-slate-blue hover:text-charcoal"
                : "border-charcoal/10 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white",
            )}
          >
            Enquire Now
            <ArrowGlyph />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
