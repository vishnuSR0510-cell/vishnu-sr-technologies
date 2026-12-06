"use client";

import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { quoteLink } from "@/lib/whatsapp";
import { ArrowGlyph, ButtonLink } from "./ui/Button";
import { Eyebrow } from "./ui/SectionHeading";
import { HeroVisual } from "./visuals/HeroVisual";

const ease = [0.22, 1, 0.36, 1] as const;
const headingLines = [["Turning", "Ideas", "Into"], ["Technology", "Solutions."]];

export function Hero() {
  let wordIndex = 0;

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-charcoal text-white"
    >
      {/* Elegant, slow background movement (pure CSS, GPU friendly) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-dark mask-fade-b absolute inset-0" />
        <div className="absolute -left-[15%] -top-[30%] h-[70%] w-[60%] animate-drift rounded-full bg-slate-blue/[0.13] blur-[120px]" />
        <div className="absolute -bottom-[30%] right-[-10%] h-[70%] w-[55%] animate-drift-slow rounded-full bg-slate-blue/[0.10] blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-blue/30 to-transparent" />
      </div>

      <div className="shell grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1fr_1.02fr] lg:gap-10 lg:pb-28 lg:pt-24">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <Eyebrow tone="dark">Technology • Electronics • Digital Solutions</Eyebrow>
          </motion.div>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[40px] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[56px] lg:text-[60px] xl:text-[64px]"
          >
            {headingLines.map((line, li) => (
              <span key={li} className="block">
                {line.map((word) => {
                  const i = wordIndex++;
                  return (
                    <span key={word} className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-bottom">
                      <motion.span
                        className={`inline-block ${li === 1 ? "-mb-[0.14em] pb-[0.14em] bg-gradient-to-r from-white via-slate-blue-light to-slate-blue bg-clip-text text-transparent" : ""}`}
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease }}
                      >
                        {word}
                      </motion.span>
                      {" "}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            className="mt-6 max-w-[540px] text-base leading-relaxed text-slate-blue-light/85 sm:text-lg"
          >
            From innovative electronics projects to modern websites, mobile applications and AI-powered
            automation, we help students, institutions and businesses bring their ideas to life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="#services" variant="primary" className="px-6 py-3.5">
              Explore Our Services
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={quoteLink}
              external
              variant="outline-dark"
              className="px-6 py-3.5"
              aria-label="Get a Free Quote on WhatsApp (opens in a new tab)"
            >
              Get a Free Quote
              <ArrowGlyph />
            </ButtonLink>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs font-medium uppercase tracking-[0.16em] text-slate-blue"
          >
            {["Electronics Projects", "Web & Mobile", "AI Automation", "Home Automation"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1 rounded-full bg-slate-blue" />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="px-2 sm:px-6 lg:px-0">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
