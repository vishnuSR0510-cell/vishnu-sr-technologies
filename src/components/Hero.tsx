import Image from "next/image";
import heroWorkspace from "@/assets/images/svc-web.jpg";
import { contact } from "@/config/contact";
import { quoteLink } from "@/lib/whatsapp";
import { ArrowGlyph, ButtonLink } from "./ui/Button";
import { Accent } from "./ui/SectionHeading";

const pillars = [
  { index: "01", title: "Software & digital", text: "Websites, applications and business systems." },
  { index: "02", title: "AI & digital growth", text: "Useful automation, marketing and social media." },
  { index: "03", title: "Hardware & IoT", text: "Embedded products and connected spaces." },
];

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-950 text-white"
    >
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[58%]">
        <div className="animate-hero-zoom absolute inset-0">
          <Image
            src={heroWorkspace}
            alt=""
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[58%_center] lg:object-[62%_center]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/40 lg:from-ink-950 lg:via-ink-950/70 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/45" />
        <div className="grain absolute inset-0" />
      </div>

      <div className="shell relative flex flex-1 items-center pb-14 pt-28 sm:pt-36 lg:pb-20">
        <div className="w-full max-w-[720px]">
          <p className="animate-rise flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-300">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 backdrop-blur">
              <span className="size-1.5 rounded-full bg-brass-400" aria-hidden="true" />
              {contact.location.city}, India
            </span>
            Digital solutions · Technology · Engineering
          </p>

          <h1
            id="hero-title"
            className="animate-rise mt-8 text-balance font-display text-[46px] font-semibold leading-[1.01] tracking-[-0.045em] [animation-delay:120ms] sm:text-6xl lg:text-[76px] xl:text-[84px]"
          >
            Digital solutions, built to move business <Accent tone="dark">forward.</Accent>
          </h1>

          <p className="animate-rise mt-7 max-w-[600px] text-pretty text-base leading-relaxed text-ink-200 [animation-delay:240ms] sm:text-lg">
            Websites, mobile applications, AI-powered workflows and business systems designed to help businesses work smarter.
            Hardware and electronics extend those digital ideas into connected products and spaces.
          </p>

          <div className="animate-rise mt-10 flex flex-col gap-3 [animation-delay:360ms] sm:flex-row">
            <ButtonLink href="#services" variant="primary" size="lg">
              Explore digital solutions
              <ArrowGlyph />
            </ButtonLink>
            <ButtonLink
              href={quoteLink}
              external
              variant="ghost-dark"
              size="lg"
              aria-label="Discuss your project on WhatsApp (opens in a new tab)"
            >
              Discuss your project
              <ArrowGlyph diagonal />
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-ink-950/60 backdrop-blur-md">
        <ul className="shell grid divide-white/10 sm:grid-cols-3 sm:divide-x">
          {pillars.map((p, i) => (
            <li
              key={p.index}
              style={{ animationDelay: `${480 + i * 90}ms` }}
              className="animate-rise flex gap-4 border-b border-white/10 py-5 last:border-b-0 sm:border-b-0 sm:px-6 sm:py-7 sm:first:pl-0"
            >
              <span className="font-mono text-xs text-brass-400">{p.index}</span>
              <span>
                <span className="block text-sm font-semibold text-white">{p.title}</span>
                <span className="mt-1 block text-sm text-ink-300">{p.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
