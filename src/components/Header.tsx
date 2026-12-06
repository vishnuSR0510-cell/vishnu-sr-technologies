"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/config/site";
import { quoteLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { Logo } from "./ui/Logo";
import { ArrowGlyph, ButtonLink } from "./ui/Button";
import { WhatsAppIcon } from "./icons/BrandIcons";

type SectionId = (typeof navItems)[number]["id"];

function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Header() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  // Close the mobile menu with Escape and lock page scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const highlighted = hovered ?? active;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-500",
        scrolled
          ? "border-charcoal-line/80 bg-charcoal/85 shadow-[0_12px_40px_-20px_rgb(0_0_0/0.7)] backdrop-blur-xl"
          : "border-charcoal-line bg-charcoal",
      )}
    >
      <div className="shell flex h-20 items-center justify-between">
        <a href="#home" aria-label="Vishnu SR Technologies — back to top" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-2" onMouseLeave={() => setHovered(null)}>
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onMouseEnter={() => setHovered(item.id)}
                    onFocus={() => setHovered(item.id)}
                    onBlur={() => setHovered(null)}
                    className={cn(
                      "relative block px-4 py-2 text-sm font-semibold tracking-[0.1px] transition-colors duration-300",
                      isActive || hovered === item.id ? "text-white" : "text-slate-blue-light/90",
                    )}
                  >
                    {highlighted === item.id && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-4 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-slate-blue to-transparent"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink
              href={quoteLink}
              external
              variant="primary"
              aria-label="Get a Quote on WhatsApp (opens in a new tab)"
            >
              Get a Quote
              <ArrowGlyph />
            </ButtonLink>
          </div>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-charcoal-line bg-charcoal-raised text-white md:hidden"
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
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 5rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full overflow-hidden border-t border-charcoal-line bg-charcoal md:hidden"
          >
            <nav aria-label="Mobile" className="shell flex h-full flex-col pb-8 pt-6">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
                className="flex flex-col"
              >
                {navItems.map((item) => (
                  <motion.li
                    key={item.id}
                    variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                    className="border-b border-charcoal-line"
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
                      aria-current={active === item.id ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-5 font-display text-2xl font-semibold",
                        active === item.id ? "text-white" : "text-slate-blue-light/80",
                      )}
                    >
                      {item.label}
                      <ArrowGlyph className="text-slate-blue" />
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="mt-auto space-y-3 pt-8">
                <ButtonLink href={quoteLink} external variant="primary" className="w-full py-4">
                  <WhatsAppIcon className="size-5" />
                  Get a Quote on WhatsApp
                </ButtonLink>
                <p className="text-center text-xs text-slate-blue">Technology • Innovation • Digital Growth</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
