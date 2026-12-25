import { Headset, Lightbulb, MessagesSquare, UsersRound, Wrench } from "lucide-react";
import { contact } from "@/config/contact";
import { quoteLink } from "@/lib/whatsapp";
import { ArrowGlyph, ButtonLink } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { Accent, SectionHeading } from "./ui/SectionHeading";

const features = [
  {
    title: "Digital solutions that work",
    description: "Websites, applications and business systems shaped around real requirements, not just appearances.",
    icon: Wrench,
  },
  {
    title: "Hardware when it adds value",
    description: "Connected devices, electronics and firmware complement the software when a project needs both.",
    icon: Lightbulb,
  },
  {
    title: "Built around your users",
    description: "Solutions shaped by the needs of the businesses, institutions and individuals who will actually use them.",
    icon: UsersRound,
  },
  {
    title: "End-to-end support",
    description: "Guidance from the first conversation through development, delivery and the improvements that follow.",
    icon: Headset,
  },
];

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden bg-paper py-24 sm:py-32 lg:py-40">
      <div className="shell">
        <SectionHeading
          id="why-title"
          index="05"
          eyebrow="Why choose us"
          align="split"
          title={
            <>
              A hands-on partner, <Accent>invested</Accent> in the outcome.
            </>
          }
          subtitle="Practical, curious and committed to seeing your idea through, from the first sketch to a system that works."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-[1fr_2fr]">
          {/* Direct-contact card */}
          <Reveal className="relative isolate flex flex-col overflow-hidden rounded-3xl bg-ink-950 p-8 text-white sm:p-10">
            <div aria-hidden="true" className="bg-grid-ink absolute inset-0 -z-10" />
            <div aria-hidden="true" className="absolute -bottom-24 -right-24 -z-10 size-72 rounded-full bg-brass-400/15 blur-[90px]" />
            <span className="flex size-12 items-center justify-center rounded-2xl bg-brass-400 text-ink-950">
              <MessagesSquare className="size-[22px]" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="mt-8 font-display text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]">
              Talk directly with the person building your project.
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-300">
              As a founder-led company, your enquiry reaches {contact.person} directly: no account managers, no
              hand-offs, just clear answers.
            </p>
            <div className="mt-auto pt-10">
              <ButtonLink href={quoteLink} external variant="primary" aria-label="Start a conversation on WhatsApp (opens in a new tab)">
                Start a conversation
                <ArrowGlyph diagonal />
              </ButtonLink>
            </div>
          </Reveal>

          <ul className="grid gap-5 sm:grid-cols-2">
            {features.map(({ title, description, icon: Icon }, i) => (
              <li key={title}>
                <Reveal
                  delay={0.06 * i}
                  className="group h-full rounded-3xl border border-ink-900/[0.07] bg-white p-7 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-500 ease-premium hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-paper-200 text-ink-900 transition-colors duration-500 group-hover:bg-ink-900 group-hover:text-brass-300">
                      <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-ink-400">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-8 font-display text-xl font-semibold tracking-[-0.02em] text-ink-950">{title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{description}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
