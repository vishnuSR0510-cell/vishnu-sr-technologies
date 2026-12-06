"use client";

import { motion } from "motion/react";
import { Building2, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { contact, emailHref, phoneHref } from "@/config/contact";
import { quoteLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons/BrandIcons";
import { ButtonLink } from "./ui/Button";
import { EnquiryForm } from "./EnquiryForm";
import { Eyebrow } from "./ui/SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

const details = [
  { icon: UserRound, label: "Founder & Contact", value: contact.person },
  { icon: Building2, label: "Company", value: contact.company },
  { icon: Phone, label: "Phone", value: contact.phoneDisplay, href: phoneHref },
  { icon: WhatsAppIcon, label: "WhatsApp", value: contact.phoneDisplay, href: quoteLink, external: true },
  ...(contact.email ? [{ icon: Mail, label: "Email", value: contact.email, href: emailHref }] : []),
  { icon: MapPin, label: "Location", value: contact.location.display },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-charcoal py-24 text-white sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-dark mask-fade-b absolute inset-0" />
        <div className="absolute -left-40 top-1/3 size-[520px] animate-drift-slow rounded-full bg-slate-blue/10 blur-[120px]" />
      </div>

      <div className="shell grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.9, ease }}
        >
          <Eyebrow tone="dark">Get in Touch</Eyebrow>
          <h2 id="contact-title" className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Let&apos;s Build Something Together.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-blue-light/80 sm:text-lg">
            Have an electronics project idea or need a digital solution for your business? Let&apos;s discuss your
            requirements.
          </p>

          <address className="mt-10 grid gap-x-6 gap-y-5 not-italic sm:grid-cols-2">
            {details.map(({ icon: Icon, label, value, href, external }) => {
              const content = (
                <>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-charcoal-raised text-slate-blue-light transition-colors duration-300 group-hover:border-slate-blue group-hover:bg-slate-blue group-hover:text-charcoal">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-blue">{label}</span>
                    <span className="block break-words text-[15px] font-medium text-white">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-3.5"
                >
                  {content}
                </a>
              ) : (
                <div key={label} className="group flex items-center gap-3.5">
                  {content}
                </div>
              );
            })}
          </address>

          <ButtonLink href={quoteLink} external variant="primary" className="mt-10 px-6 py-3.5">
            <WhatsAppIcon className="size-5" />
            Chat Directly on WhatsApp
          </ButtonLink>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="rounded-3xl border border-white/10 bg-charcoal-deep/90 p-6 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] sm:p-9"
        >
          <EnquiryForm />
        </motion.div>
      </div>
    </section>
  );
}
