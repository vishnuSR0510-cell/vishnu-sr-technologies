"use client";

import { motion } from "motion/react";
import { serviceCategories, type ServiceCategory } from "@/config/services";
import { cn } from "@/lib/cn";
import { ServiceCard } from "./ServiceCard";
import { Reveal, staggerParent } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

function CategoryHeader({ category, dark }: { category: ServiceCategory; dark: boolean }) {
  const Icon = category.icon;
  return (
    <Reveal className={cn("flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between", dark ? "border-white/10" : "border-charcoal/10")}>
      <div className="flex items-center gap-4">
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-xl",
            dark ? "bg-slate-blue text-charcoal" : "bg-charcoal text-slate-blue-light",
          )}
        >
          <Icon className="size-[22px]" aria-hidden="true" />
        </span>
        <div>
          <p className={cn("text-[11px] font-semibold uppercase tracking-[0.24em]", dark ? "text-slate-blue" : "text-slate-blue-dark")}>
            {category.label}
          </p>
          <h3 className={cn("font-display text-xl font-semibold sm:text-2xl", dark ? "text-white" : "text-charcoal")}>
            {category.title}
          </h3>
        </div>
      </div>
      <p className={cn("max-w-md text-sm leading-relaxed", dark ? "text-slate-blue-light/75" : "text-charcoal/60")}>
        {category.intro}
      </p>
    </Reveal>
  );
}

export function Services() {
  const [digital, electronics] = serviceCategories;

  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-white pb-24 sm:pb-28 lg:pb-32">
      <div className="shell border-t border-charcoal/[0.07] pt-20 sm:pt-24">
        <SectionHeading
          id="services-title"
          eyebrow="Our Services"
          title="What We Offer"
          subtitle="Complete Technology Solutions Under One Roof."
        />

        {/* Category A — Digital & Technology Solutions */}
        <div className="mt-16">
          <CategoryHeader category={digital} dark={false} />
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-6"
          >
            {digital.services.map((s, i) => (
              <ServiceCard
                key={s.id}
                service={s}
                index={i + 1}
                tone="digital"
                wide={i >= 3}
                className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Category B — Electronics & Engineering Solutions: dark engineering panel */}
      <div className="shell mt-20">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-charcoal px-5 py-12 sm:px-10 sm:py-14 lg:px-12">
          <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10 opacity-70" />
          <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-slate-blue/15 blur-[100px]" />
          <CategoryHeader category={electronics} dark />
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {electronics.services.map((s, i) => (
              <ServiceCard
                key={s.id}
                service={s}
                index={digital.services.length + i + 1}
                tone="electronics"
                className={i === 2 ? "md:col-span-2 lg:col-span-1" : undefined}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
