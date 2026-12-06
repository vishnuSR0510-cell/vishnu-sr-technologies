"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Cpu, Fan, Lightbulb, Thermometer, Wifi, Zap } from "lucide-react";
import { Laptop } from "./Laptop";
import { DevBoard } from "./DevBoard";

/** Slow, small vertical float. Disabled automatically for reduced motion. */
function Float({
  children,
  className,
  delay = 0,
  distance = 8,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      animate={reduce ? undefined : { y: [0, -distance, 0] }}
      transition={{ duration: 7, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span className={`relative inline-flex h-5 w-9 shrink-0 rounded-full p-0.5 transition-colors ${on ? "bg-slate-blue" : "bg-charcoal-line"}`}>
      <span className={`size-4 rounded-full bg-white shadow transition-transform ${on ? "translate-x-4" : ""}`} />
    </span>
  );
}

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  // Layered parallax: far layers move less than near ones.
  const yLaptop = useTransform(progress, [0, 1], [30, -30]);
  const yBoard = useTransform(progress, [0, 1], [70, -70]);
  const yCard = useTransform(progress, [0, 1], [50, -90]);
  const yChips = useTransform(progress, [0, 1], [20, -50]);

  return (
    <div ref={ref} className="relative mx-auto aspect-[1.08] w-full max-w-[600px] select-none">
      {/* Lighting */}
      <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-slate-blue/20 blur-[90px]" />
      <div aria-hidden="true" className="absolute inset-0 rounded-[32px] border border-white/[0.06] bg-gradient-to-br from-white/[0.05] to-transparent" />
      <div aria-hidden="true" className="bg-grid-dark mask-radial absolute inset-0 rounded-[32px] opacity-80" />

      {/* Laptop */}
      <motion.div style={{ y: yLaptop }} className="absolute left-[3%] top-[17%] w-[84%]">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Laptop className="h-auto w-full drop-shadow-[0_40px_60px_rgb(0_0_0/0.55)]" />
        </motion.div>
      </motion.div>

      {/* Development board */}
      <motion.div style={{ y: yBoard }} className="absolute bottom-[2%] right-[-2%] w-[52%] sm:right-[-4%]">
        <motion.div
          initial={{ opacity: 0, x: 40, rotate: -2 }}
          animate={{ opacity: 1, x: 0, rotate: -8 }}
          transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <DevBoard id="hero-board" className="h-auto w-full drop-shadow-[0_30px_40px_rgb(0_0_0/0.6)]" />
        </motion.div>
      </motion.div>

      {/* Smart home control card */}
      <motion.div style={{ y: yCard }} className="absolute right-[-1%] top-[1%] w-[44%] min-w-[168px] sm:right-[-3%]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <Float delay={0.4}>
            <div
              role="img"
              aria-label="Smart home automation panel controlling lights, fan and temperature"
              className="rounded-2xl border border-white/10 bg-charcoal-raised/90 p-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] backdrop-blur-md sm:p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-blue sm:text-[11px]">Smart Home</span>
                <Wifi className="size-3.5 text-slate-blue-light" aria-hidden="true" />
              </div>
              <ul className="mt-3 space-y-2.5 text-[11px] text-slate-blue-light sm:text-xs" aria-hidden="true">
                <li className="flex items-center gap-2">
                  <Lightbulb className="size-3.5 text-white" />
                  <span className="flex-1">Lights</span>
                  <Toggle on />
                </li>
                <li className="flex items-center gap-2">
                  <Fan className="size-3.5 text-white" />
                  <span className="flex-1">Fan</span>
                  <Toggle on />
                </li>
                <li className="flex items-center gap-2">
                  <Thermometer className="size-3.5 text-white" />
                  <span className="flex-1">Room</span>
                  <span className="font-semibold text-white">26°C</span>
                </li>
              </ul>
            </div>
          </Float>
        </motion.div>
      </motion.div>

      {/* Floating status chips */}
      <motion.div style={{ y: yChips }} className="absolute left-[-2%] top-[4%] sm:left-[-4%]">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 1 }}>
          <Float delay={1.2} distance={6}>
            <div aria-hidden="true" className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-charcoal-raised/90 px-3 py-2 shadow-xl backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-slate-blue opacity-60 [animation-duration:2.4s]" />
                <span className="relative inline-flex size-2 rounded-full bg-slate-blue-light" />
              </span>
              <span className="text-[11px] font-medium text-white sm:text-xs">Device connected</span>
              <Cpu className="size-3.5 text-slate-blue" />
            </div>
          </Float>
        </motion.div>
      </motion.div>

      <motion.div style={{ y: yChips }} className="absolute bottom-[14%] left-[2%]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.15 }}>
          <Float delay={2} distance={7}>
            <div aria-hidden="true" className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white px-3 py-2 shadow-2xl">
              <span className="flex size-6 items-center justify-center rounded-md bg-charcoal text-slate-blue-light">
                <Zap className="size-3.5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] font-semibold text-charcoal sm:text-xs">Automation active</span>
                <span className="block text-[10px] text-slate-blue-dark">AI workflow running</span>
              </span>
            </div>
          </Float>
        </motion.div>
      </motion.div>
    </div>
  );
}
