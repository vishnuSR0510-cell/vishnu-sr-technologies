import Image from "next/image";
import { serviceCategories, type Service, type ServiceCategory } from "@/config/services";
import { cn } from "@/lib/cn";
import { ImageReveal, Reveal } from "./ui/Reveal";
import { Accent, SectionHeading } from "./ui/SectionHeading";
import { ArrowGlyph } from "./ui/Button";

function getCategory(id: ServiceCategory["id"]): ServiceCategory {
  const category = serviceCategories.find((item) => item.id === id);
  if (!category) throw new Error(`Service category "${id}" must be configured in src/config/services.ts.`);
  return category;
}

function HardwareSolution({ service, index }: { service: Service; index: number }) {
  return (
    <Reveal className="h-full">
      <a
        href={`#${service.id}`}
        className="group relative flex min-h-[340px] h-full flex-col justify-end overflow-hidden rounded-3xl bg-ink-900 text-white"
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-premium group-hover:scale-[1.05]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/5 transition-colors duration-500 group-hover:via-ink-950/65" />
        <div className="relative p-6 sm:p-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass-300">
            {String(index).padStart(2, "0")} · Hardware & electronics
          </p>
          <h4 className="mt-3 font-display text-2xl font-semibold tracking-[-0.025em]">{service.title}</h4>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-200">{service.description}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white">
            Explore service
            <ArrowGlyph className="group-hover:translate-x-1" />
          </span>
        </div>
      </a>
    </Reveal>
  );
}

const stack = [
  "Web applications",
  "Mobile apps",
  "AI solutions",
  "Business dashboards",
  "Digital marketing",
  "Workflow automation",
  "ESP32",
  "Arduino",
  "Sensors & actuators",
  "Firmware",
  "Wi-Fi & Bluetooth",
];

export function Solutions() {
  const digital = getCategory("digital");
  const electronics = getCategory("electronics");
  const featuredService = digital.services.find((service) => service.id === "business-technology");

  if (!featuredService) {
    throw new Error('The "business-technology" service must be configured in src/config/services.ts.');
  }

  return (
    <section id="solutions" aria-labelledby="solutions-title" className="relative overflow-hidden bg-paper pb-16 pt-24 sm:pb-20 sm:pt-32 lg:pt-40">
      <div className="shell">
        <SectionHeading
          id="solutions-title"
          index="03"
          eyebrow="Solutions"
          align="split"
          title={
            <>
              Digital first. Connected <Accent>by design.</Accent>
            </>
          }
          subtitle="We create useful digital products and business systems, with hardware and electronics expertise to bring connected ideas into the real world."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <Reveal className="h-full">
            <ImageReveal className="group relative min-h-[440px] h-full overflow-hidden rounded-[28px] bg-ink-900 sm:min-h-[520px]">
              <Image
                src={featuredService.image}
                alt={featuredService.imageAlt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover object-[42%_center] transition-transform duration-[1.4s] ease-premium group-hover:scale-[1.04]"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/65 to-ink-950/30" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6 sm:p-8">
                <span className="rounded-full border border-white/20 bg-ink-950/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  Software & digital solutions
                </span>
                <span className="font-mono text-xs text-brass-300">01 / 02</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass-300">Built around your workflow</p>
                <h3 className="mt-3 max-w-lg font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                  Business technology that makes work simpler.
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-200 sm:text-base">
                  {featuredService.description}
                </p>
                <a
                  href={`#${featuredService.id}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-brass-200"
                >
                  Explore business technology
                  <ArrowGlyph />
                </a>
              </div>
            </ImageReveal>
          </Reveal>

          <Reveal delay={0.1} className="flex h-full flex-col rounded-[28px] border border-ink-900/10 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-9">
            <div className="flex items-start justify-between gap-5 border-b border-ink-900/10 pb-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass-700">01 · Software & digital</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-ink-950">
                  Digital tools for real work.
                </h3>
              </div>
              <span aria-hidden="true" className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-paper-200 font-mono text-xs text-ink-600 sm:flex">
                {String(digital.services.length).padStart(2, "0")}
              </span>
            </div>
            <ul className="mt-2 divide-y divide-ink-900/10">
              {digital.services.map((service, i) => (
                <li key={service.id}>
                  <a
                    href={`#${service.id}`}
                    className={cn(
                      "group flex items-start gap-4 py-4 transition-colors duration-300 hover:text-brass-700",
                      i === digital.services.length - 1 && "pb-1",
                    )}
                  >
                    <span className="pt-0.5 font-mono text-[10px] text-brass-700">{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-ink-950 transition-colors group-hover:text-brass-700 sm:text-[15px]">
                        {service.title}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-ink-500">{service.description}</span>
                    </span>
                    <ArrowGlyph className="mt-0.5 text-ink-400 group-hover:text-brass-700" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-24 border-t border-ink-900/10 pt-16 sm:mt-28 sm:pt-20">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
                <span className="text-brass-700">02</span> / Hardware & Electronics Solutions
              </p>
              <h3 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink-950 sm:text-4xl">
                Physical technology, made practical.
              </h3>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-ink-500">
              When a project calls for more than software, we design electronics, connected devices and smart spaces to work together.
            </p>
          </div>

          <ul className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {electronics.services.map((service, i) => (
              <li key={service.id} className="h-full">
                <HardwareSolution service={service} index={i + 1} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-20 border-y border-ink-900/10 py-6 sm:mt-24">
        <p className="sr-only">Technologies we work with: {stack.join(", ")}.</p>
        <div aria-hidden="true" className="mask-fade-x flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee items-center motion-reduce:animate-none">
            {[...stack, ...stack].map((item, i) => (
              <span key={`${item}-${i}`} className="flex items-center gap-10 pr-10 font-display text-2xl font-medium tracking-[-0.02em] text-ink-400 sm:text-3xl">
                {item}
                <span className="size-1.5 rotate-45 bg-brass-500" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
