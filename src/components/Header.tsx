"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { navItems, site } from "@/config/site";
import { contact, phoneHref } from "@/config/contact";
import { quoteLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { Logo } from "./ui/Logo";
import { ArrowGlyph, ButtonLink } from "./ui/Button";
import { WhatsAppIcon } from "./icons/BrandIcons";

type SectionId = (typeof navItems)[number]["id"];

function useActiveSection(): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      // A thin band across the middle of the viewport decides the active section.
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    // Clear the highlight when back at the hero.
    const hero = document.getElementById("home");
    const heroObserver = new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), {
      rootMargin: "-45% 0px -54% 0px",
    });
    if (hero) heroObserver.observe(hero);

    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, []);

  return active;
}

export function Header() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Close the mobile menu with Escape, lock page scroll while open, and close it on desktop resize.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onResize = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "border-b transition-[background-color,border-color,backdrop-filter] duration-500 ease-premium",
          solid ? "border-white/[0.08] bg-ink-950/80 backdrop-blur-xl backdrop-saturate-150" : "border-transparent bg-transparent",
        )}
      >
        <div className={cn("shell flex items-center justify-between transition-[height] duration-500 ease-premium", scrolled ? "h-16" : "h-20")}>
          <a href="#home" aria-label={`${site.name}, back to top`} onClick={() => setOpen(false)} className="rounded-xl">
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur-md">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id} className="relative">
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-white/[0.09]"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <a
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative block rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300",
                        isActive ? "text-white" : "text-ink-300 hover:text-white",
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={phoneHref}
              className="hidden font-mono text-xs tracking-wide text-ink-300 transition-colors hover:text-white xl:block"
            >
              {contact.phoneDisplay}
            </a>
            {/* Wrapper controls visibility: ButtonLink's own inline-flex would override `hidden`. */}
            <div className="hidden sm:block">
              <ButtonLink
                href={quoteLink}
                external
                variant="primary"
                className="h-10"
                aria-label="Start a project on WhatsApp (opens in a new tab)"
              >
                Start a project
                <ArrowGlyph />
              </ButtonLink>
            </div>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.2 }}
                >
                  {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={cn("fixed inset-x-0 bottom-0 overflow-y-auto bg-ink-950 lg:hidden", scrolled ? "top-16" : "top-20")}
          >
            <div aria-hidden="true" className="bg-grid-ink mask-fade-b pointer-events-none absolute inset-0" />
            <nav aria-label="Mobile" className="shell relative flex min-h-full flex-col pb-10 pt-6">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } } }}
              >
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                    className="border-b border-white/[0.08]"
                  >
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        setOpen(false);
                        // Scroll once the menu has closed and page scrolling is unlocked.
                        requestAnimationFrame(() => {
                          document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                          history.replaceState(null, "", item.href);
                        });
                      }}
                      aria-current={active === item.id ? "location" : undefined}
                      className="group flex items-baseline gap-4 py-5"
                    >
                      <span className="font-mono text-xs text-brass-400">0{i + 1}</span>
                      <span className={cn("font-display text-3xl font-semibold tracking-[-0.03em]", active === item.id ? "text-white" : "text-ink-200")}>
                        {item.label}
                      </span>
                      <ArrowGlyph className="ml-auto self-center text-ink-400" />
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="mt-auto space-y-4 pt-10">
                <ButtonLink href={quoteLink} external variant="primary" size="lg" className="w-full">
                  <WhatsAppIcon className="size-5" />
                  Start a project on WhatsApp
                </ButtonLink>
                <a href={phoneHref} className="block text-center font-mono text-sm text-ink-300">
                  {contact.phoneDisplay}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
