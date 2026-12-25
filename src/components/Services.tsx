import Image from "next/image";
import { serviceCategories, type ServiceCategory } from "@/config/services";
import { serviceMessage, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { ServiceCard } from "./ServiceCard";
import { ImageReveal, Reveal } from "./ui/Reveal";
import { ArrowGlyph, ButtonLink } from "./ui/Button";
import { Accent, SectionHeading } from "./ui/SectionHeading";

function getCategory(id: ServiceCategory["id"]): ServiceCategory {
  const category = serviceCategories.find((c) => c.id === id);
  if (!category) throw new Error(`Service category "${id}" must be configured in src/config/services.ts.`);
  return category;
}

function CategoryHeader({ category, number, dark }: { category: ServiceCategory; number: string; dark: boolean }) {
  const Icon = category.icon;
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5 border-b pb-8 md:flex-row md:items-end md:justify-between",
        dark ? "border-white/10" : "border-ink-900/10",
      )}
    >
      <div className="flex items-center gap-4">
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-2xl",
            dark ? "bg-brass-400 text-ink-950" : "bg-ink-900 text-brass-300",
          )}
        >
          <Icon className="size-[22px]" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div>
          <p className={cn("font-mono text-[11px] uppercase tracking-[0.2em]", dark ? "text-ink-300" : "text-ink-500")}>
            <span className={dark ? "text-brass-400" : "text-brass-700"}>{number}</span> / {category.label}
          </p>
          <h3 className={cn("mt-1.5 font-display text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]", dark ? "text-white" : "text-ink-950")}>
            {category.title}
          </h3>
        </div>
      </div>
      <p className={cn("max-w-md text-[15px] leading-relaxed", dark ? "text-ink-300" : "text-ink-500")}>{category.intro}</p>
    </Reveal>
  );
}

export function Services() {
  const digital = getCategory("digital");
  const electronics = getCategory("electronics");
  const training = getCategory("training");
  const trainingService = training.services[0];

  return (
    <section id="services" aria-labelledby="services-title">
      <div className="relative isolate overflow-hidden bg-ink-950 py-24 text-white sm:py-32 lg:py-40">
        <div aria-hidden="true" className="bg-grid-ink mask-fade-b absolute inset-0 -z-10" />
        <div aria-hidden="true" className="absolute -right-48 -top-48 -z-10 size-[40rem] rounded-full bg-brass-400/[0.06] blur-[140px]" />
        <div className="shell">
          <SectionHeading
            id="services-title"
            index="02"
            eyebrow="Services"
            tone="dark"
            align="split"
            title={
              <>
                Digital tools for business, <Accent tone="dark">built to work.</Accent>
              </>
            }
            subtitle="Software and digital solutions are our first focus, backed by practical hardware and electronics expertise when your project needs it."
          />

          <div className="mt-16 sm:mt-20">
            <CategoryHeader category={digital} number="01" dark />
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
              {digital.services.map((service, i) => {
                const featured = i < 2;
                return (
                <Reveal
                  key={service.id}
                  delay={(i % 3) * 0.08}
                  className={cn("h-full", featured ? "lg:col-span-3" : "lg:col-span-2", i === 4 && "md:col-span-2 lg:col-span-2")}
                >
                  <ServiceCard
                    service={service}
                    index={i + 1}
                    tone="dark"
                    featured={featured}
                    sizes={
                      featured
                        ? "(min-width: 1280px) 610px, (min-width: 768px) 50vw, 100vw"
                        : "(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
                    }
                  />
                </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-paper-200 py-24 sm:py-32">
        <div className="shell">
          <CategoryHeader category={electronics} number="02" dark={false} />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {electronics.services.map((service, i) => (
              <Reveal key={service.id} delay={i * 0.08} className="h-full">
                <ServiceCard
                  service={service}
                  index={digital.services.length + i + 1}
                  tone="light"
                  sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
                />
              </Reveal>
            ))}
          </div>

          <div className="mt-24 sm:mt-28">
            <CategoryHeader category={training} number="03" dark={false} />
            <Reveal className="mt-10 overflow-hidden rounded-[28px] border border-ink-900/10 bg-white shadow-[var(--shadow-card)]">
              <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
                <div className="p-6 sm:p-9 lg:p-11">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass-700">
                    Practical · Project-based · Technology-led
                  </p>
                  <h4 className="mt-4 max-w-lg font-display text-2xl font-semibold tracking-[-0.03em] text-ink-950 sm:text-3xl">
                    Build skills by building real things.
                  </h4>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-500">
                    {trainingService.description}
                  </p>
                  <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {trainingService.features.map((feature, i) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-ink-600">
                        <span className="mt-0.5 font-mono text-[10px] text-brass-700">{String(i + 1).padStart(2, "0")}</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href={whatsappLink(serviceMessage(trainingService.enquiryName))}
                    external
                    variant="ink"
                    className="mt-8"
                    aria-label="Enquire about Technology Training and Education on WhatsApp (opens in a new tab)"
                  >
                    Enquire about training
                    <ArrowGlyph diagonal />
                  </ButtonLink>
                </div>
                <ImageReveal className="group relative min-h-[300px] overflow-hidden bg-ink-900 lg:min-h-full">
                  <Image
                    src={trainingService.image}
                    alt={trainingService.imageAlt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 500px, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-premium group-hover:scale-[1.04]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/75 via-ink-950/10 to-transparent" />
                  <p className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-[0.2em] text-white sm:bottom-8 sm:left-8">
                    Learn by making · Apply by building
                  </p>
                </ImageReveal>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
