import Image from "next/image";
import processPlanning from "@/assets/images/process-planning.jpg";
import { ImageReveal, Reveal } from "./ui/Reveal";
import { Accent, SectionHeading } from "./ui/SectionHeading";

const steps = [
  {
    title: "Discover",
    text: "We start by understanding the problem: who will use the solution, the constraints you work within and what success looks like.",
    detail: "Requirements · Goals · Constraints",
  },
  {
    title: "Design",
    text: "System architecture, component selection and interface design, agreed with you as a clear scope before development begins.",
    detail: "Architecture · Hardware · UI/UX",
  },
  {
    title: "Build & test",
    text: "Iterative development with regular check-ins. Hardware is tested on the bench; software is reviewed on real devices.",
    detail: "Prototyping · Firmware · Software",
  },
  {
    title: "Deliver & support",
    text: "Handover with documentation and guidance, followed by support as your system, product or team grows.",
    detail: "Documentation · Handover · Support",
  },
];

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="relative isolate overflow-hidden bg-ink-900 py-24 text-white sm:py-32 lg:py-40">
      <div aria-hidden="true" className="bg-grid-ink mask-fade-b absolute inset-0 -z-10 opacity-70" />
      <div className="shell grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="process-title"
            index="04"
            eyebrow="Process"
            tone="dark"
            title={
              <>
                A clear path from <Accent tone="dark">idea</Accent> to working system.
              </>
            }
            subtitle="A straightforward way of working, so you always know what is being built, why, and what happens next."
          />
          <ImageReveal className="relative mt-12 hidden aspect-[16/10] overflow-hidden rounded-3xl lg:block">
            <Image
              src={processPlanning}
              alt="Technical drawings, tools and a laptop spread across a planning table"
              fill
              placeholder="blur"
              sizes="(min-width: 1280px) 540px, 45vw"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-ink-950/25" />
          </ImageReveal>
        </div>

        <ol className="relative">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.06} className="group grid grid-cols-[auto_1fr] gap-x-6 border-t border-white/10 py-10 sm:gap-x-10 sm:py-12">
                <span className="font-mono text-sm text-brass-400">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-white transition-colors duration-500 group-hover:text-brass-200 sm:text-4xl">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-300">{step.text}</p>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">{step.detail}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
