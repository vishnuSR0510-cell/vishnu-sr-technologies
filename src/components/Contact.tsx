import Image from "next/image";
import { Building2, Mail, MapPin, Phone, UserRound } from "lucide-react";
import contactBoard from "@/assets/images/contact-board.jpg";
import { contact, emailHref, phoneHref } from "@/config/contact";
import { quoteLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons/BrandIcons";
import { ButtonLink } from "./ui/Button";
import { EnquiryForm } from "./EnquiryForm";
import { Reveal } from "./ui/Reveal";
import { Accent, Eyebrow } from "./ui/SectionHeading";

type Detail = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

const details: Detail[] = [
  { icon: UserRound, label: "Founder & contact", value: contact.person },
  { icon: Building2, label: "Company", value: contact.company },
  { icon: Phone, label: "Phone", value: contact.phoneDisplay, href: phoneHref },
  { icon: WhatsAppIcon, label: "WhatsApp", value: contact.phoneDisplay, href: quoteLink, external: true },
  ...(contact.email ? [{ icon: Mail, label: "Email", value: contact.email, href: emailHref }] : []),
  { icon: MapPin, label: "Location", value: contact.location.display },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-ink-950 py-24 text-white sm:py-32 lg:py-40">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src={contactBoard} alt="" fill sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-950/90 to-ink-950/70" />
        <div className="grain absolute inset-0" />
      </div>

      <div className="shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <Eyebrow index="06" tone="dark">
            Contact
          </Eyebrow>
          <h2
            id="contact-title"
            className="mt-5 text-balance font-display text-[38px] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-6xl lg:text-[64px]"
          >
            Let&apos;s build something <Accent tone="dark">together.</Accent>
          </h2>
          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-ink-300 sm:text-lg">
            Need a website, application or business technology solution? We also build connected hardware and
            electronics projects. Share a few details and we&apos;ll take it from there.
          </p>

          <address className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 not-italic sm:grid-cols-2">
            {details.map(({ icon: Icon, label, value, href, external }, i) => {
              const content = (
                <>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-brass-300 transition-colors duration-300 group-hover:border-brass-400 group-hover:bg-brass-400 group-hover:text-ink-950">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">{label}</span>
                    <span className="mt-0.5 block break-words text-[15px] font-medium text-white">{value}</span>
                  </span>
                </>
              );
              // An odd last item spans both columns so the grid never shows an empty cell.
              const span = i === details.length - 1 && details.length % 2 === 1 ? "sm:col-span-2" : "";
              const cls = `group flex items-center gap-3.5 bg-ink-950/85 p-5 backdrop-blur ${span}`;
              return href ? (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer", "aria-label": `${label}: ${value} (opens in a new tab)` } : {})}
                  className={`${cls} transition-colors duration-300 hover:bg-ink-900/90`}
                >
                  {content}
                </a>
              ) : (
                <div key={label} className={cls}>
                  {content}
                </div>
              );
            })}
          </address>

          <ButtonLink href={quoteLink} external variant="ghost-dark" size="lg" className="mt-10">
            <WhatsAppIcon className="size-5 text-brass-300" />
            Chat directly on WhatsApp
          </ButtonLink>
        </Reveal>

        <Reveal delay={0.12} className="rounded-[28px] bg-paper p-6 text-ink-950 shadow-[var(--shadow-deep)] sm:p-10">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
