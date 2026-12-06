"use client";

import { motion } from "motion/react";
import { Headset, Lightbulb, UsersRound, Wrench } from "lucide-react";
import { staggerChild, staggerParent } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const features = [
  {
    title: "Practical Technology Solutions",
    description: "Solutions focused on real-world applications and practical requirements — built to work, not just to impress.",
    icon: Wrench,
  },
  {
    title: "Innovation & Creativity",
    description: "Exploring modern technologies and creative approaches to transform ideas into working solutions.",
    icon: Lightbulb,
  },
  {
    title: "Student & Business Focus",
    description: "Solutions designed around the specific needs of students, educational institutions and businesses.",
    icon: UsersRound,
  },
  {
    title: "End-to-End Support",
    description: "Guidance and assistance throughout the project — from the first idea to development and delivery.",
    icon: Headset,
  },
];

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden bg-mist py-24 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="bg-grid-light mask-radial absolute inset-0 opacity-60" />
      <div className="shell relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="why-title"
            eyebrow="Our Approach"
            title="Why Choose Vishnu SR Technologies?"
            subtitle="A hands-on partner for electronics and digital work — practical, curious and committed to seeing your idea through."
          />
        </div>

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {features.map(({ title, description, icon: Icon }, i) => (
            <motion.li
              key={title}
              variants={staggerChild}
              whileHover={{ y: -4 }}
              className={`group rounded-2xl border border-charcoal/[0.07] bg-white p-7 transition-[border-color,box-shadow] duration-500 hover:border-slate-blue/60 hover:shadow-[0_24px_50px_-30px_rgb(23_29_34/0.4)] ${i % 2 === 1 ? "sm:translate-y-8" : ""}`}
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-mist text-charcoal ring-1 ring-charcoal/5 transition-colors duration-300 group-hover:bg-charcoal group-hover:text-slate-blue-light">
                <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-lg font-semibold text-charcoal">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{description}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
