"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Bot, CircuitBoard, Code2, Sparkles } from "lucide-react";
import { Reveal, staggerChild, staggerParent } from "./ui/Reveal";
import { Eyebrow } from "./ui/SectionHeading";

const highlights = [
  { label: "Electronics & Innovation", icon: CircuitBoard },
  { label: "Software Development", icon: Code2 },
  { label: "AI & Automation", icon: Bot },
  { label: "Digital Solutions", icon: Sparkles },
];

export function About() {
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3.5%", "3.5%"]);

  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-white pb-20 pt-24 sm:pt-28 lg:pb-24 lg:pt-32">
      <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal y={40} className="relative order-last lg:order-first">
          <div
            ref={imageRef}
            className="relative aspect-[1120/900] overflow-hidden rounded-3xl bg-charcoal shadow-[0_40px_80px_-40px_rgb(17_23_28/0.55)] ring-1 ring-charcoal/10"
          >
            <motion.div style={{ y }} className="absolute inset-x-0 inset-y-[-4%]">
              <Image
                src="/images/workspace.svg"
                alt="Electronics and software workspace: a monitor running microcontroller code, a breadboard circuit with LEDs, an ESP32-style board and a smart home control app"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </motion.div>
          </div>
          <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-4 rounded-2xl border border-charcoal/5 bg-white/95 p-4 shadow-[0_20px_50px_-20px_rgb(17_23_28/0.35)] backdrop-blur sm:left-auto sm:right-8 sm:w-80">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-charcoal font-display text-sm font-semibold text-slate-blue-light">
              VC
            </span>
            <span>
              <span className="block text-xs uppercase tracking-[0.16em] text-slate-blue-dark">Founder</span>
              <span className="block font-display font-semibold text-charcoal">Vishnu Chandrasekaran</span>
            </span>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>About Us</Eyebrow>
            <h2
              id="about-title"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl lg:text-[44px] lg:leading-[1.1]"
            >
              About Vishnu SR Technologies
            </h2>
            <p className="mt-4 font-display text-xl font-medium text-slate-blue-dark">Built on Passion. Driven by Innovation.</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-6 space-y-4 text-[15px] leading-relaxed text-charcoal/75 sm:text-base">
            <p>
              Vishnu SR Technologies is an emerging technology and digital solutions venture founded by{" "}
              <strong className="font-semibold text-charcoal">Vishnu Chandrasekaran</strong>.
            </p>
            <p>
              Driven by an interest in electronics, software development and emerging technologies, we aim to make
              practical technology solutions accessible to students, educational institutions and businesses.
            </p>
            <p>
              From developing electronics projects and home automation systems to building websites, applications and
              AI-powered solutions, our goal is to transform ideas into practical solutions.
            </p>
          </Reveal>

          <motion.ul
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="mt-9 grid gap-3 sm:grid-cols-2"
          >
            {highlights.map(({ label, icon: Icon }) => (
              <motion.li
                key={label}
                variants={staggerChild}
                whileHover={{ y: -3 }}
                className="group flex items-center gap-3 rounded-xl border border-charcoal/[0.07] bg-mist px-4 py-3.5 transition-colors duration-300 hover:border-slate-blue/60 hover:bg-white"
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-white text-charcoal shadow-sm ring-1 ring-charcoal/5 transition-colors duration-300 group-hover:bg-charcoal group-hover:text-slate-blue-light">
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-charcoal">{label}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
