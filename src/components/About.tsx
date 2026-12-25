import Image from "next/image";
import { Bot, CircuitBoard, Code2, Layers } from "lucide-react";
import digitalDashboard from "@/assets/images/svc-business.jpg";
import webWorkspace from "@/assets/images/svc-web.jpg";
import { contact } from "@/config/contact";
import { ImageReveal, Reveal } from "./ui/Reveal";
import { Accent, Eyebrow } from "./ui/SectionHeading";

const highlights = [
  { label: "Software development", text: "Web and mobile products, built to last.", icon: Code2 },
  { label: "AI & workflow automation", text: "Less repetitive work, smoother operations.", icon: Bot },
  { label: "Embedded systems & IoT", text: "Microcontrollers, sensors and firmware.", icon: CircuitBoard },
  { label: "Connected product design", text: "Hardware and software planned together.", icon: Layers },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-paper py-24 sm:py-32 lg:py-40">
      <div className="shell grid items-center gap-16 lg:grid-cols-[1fr_1fr] lg:gap-20 xl:gap-28">
        {/* Image composition */}
        <div className="relative mx-auto w-full max-w-[560px] pb-16 pr-8 sm:pb-20 sm:pr-16 lg:mx-0">
          <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink-900 shadow-[var(--shadow-deep)]">
            <Image
              src={digitalDashboard}
              alt="Business analytics dashboard displayed on a monitor in a modern workspace"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 560px, 90vw"
              className="object-cover object-[45%_center]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 hidden font-mono sm:block text-[10px] uppercase tracking-[0.2em] text-ink-200">
              Fig. 02 — Digital business systems
            </p>
          </ImageReveal>

          <ImageReveal
            delay={0.25}
            className="absolute bottom-0 right-0 aspect-[4/3] w-[52%] overflow-hidden rounded-2xl border-[6px] border-paper bg-ink-900 shadow-[var(--shadow-card-hover)]"
          >
            <Image
              src={webWorkspace}
              alt="Laptop displaying a web development workspace"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 290px, 46vw"
              className="object-cover"
            />
          </ImageReveal>

          <Reveal
            delay={0.4}
            className="absolute left-4 top-6 rounded-2xl border border-white/10 bg-ink-950/75 px-4 py-3 text-white backdrop-blur-md sm:-left-6 sm:top-10"
          >
            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-brass-300">Founder-led</span>
            <span className="mt-1 block text-sm font-semibold">{contact.person}</span>
          </Reveal>
        </div>

        {/* Copy */}
        <div>
          <Reveal>
            <Eyebrow index="01">About us</Eyebrow>
            <h2
              id="about-title"
              className="mt-5 text-balance font-display text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] text-ink-950 sm:text-5xl lg:text-[54px]"
            >
              Digital solutions. <Accent>Thoughtful</Accent> engineering.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="mt-7 space-y-5 text-base leading-[1.8] text-ink-600 sm:text-[17px]">
            <p>
              Vishnu SR Technologies is a digital solutions and technology partner based in {contact.location.city}.
              We build practical software for businesses, institutions and individuals, with electronics and connected
              technologies as an added strength.
            </p>
            <p>
              From websites, mobile applications and automated workflows to embedded prototypes and connected devices,
              the work is guided by clear communication, useful design and solutions that fit the people who use them.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2">
              {highlights.map(({ label, text, icon: Icon }) => (
                <li key={label} className="group flex gap-4 bg-paper p-5 transition-colors duration-500 hover:bg-white">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-brass-300 transition-transform duration-500 ease-premium group-hover:-rotate-6">
                    <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink-950">{label}</span>
                    <span className="mt-1 block text-sm leading-snug text-ink-500">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
