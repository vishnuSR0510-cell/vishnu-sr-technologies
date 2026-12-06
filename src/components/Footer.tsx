import { contact, emailHref, phoneHref } from "@/config/contact";
import { serviceCategories } from "@/config/services";
import { navItems, site, socials } from "@/config/site";
import { quoteLink } from "@/lib/whatsapp";
import { socialIcons } from "./icons/BrandIcons";
import { Logo } from "./ui/Logo";

const heading = "text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-blue";
const link = "text-sm text-slate-blue-light/75 transition-colors duration-300 hover:text-white";

export function Footer() {
  const services = serviceCategories.flatMap((c) => c.services);

  return (
    <footer className="relative bg-charcoal-deep text-white" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">Footer</h2>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-blue/40 to-transparent" />
      <div className="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1fr_1.1fr] lg:gap-10 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-1">
          <a href="#home" aria-label="Vishnu SR Technologies — back to top" className="inline-block">
            <Logo subtitle />
          </a>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-blue-light/70">{site.shortDescription}</p>
          <ul className="mt-6 flex gap-3" aria-label="Social media">
            {socials.map(({ name, href }) => {
              const Icon = socialIcons[name];
              const base = "flex size-10 items-center justify-center rounded-lg border border-white/10 bg-charcoal-raised transition-colors duration-300";
              return (
                <li key={name}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${site.name} on ${name}`}
                      className={`${base} text-slate-blue-light hover:border-slate-blue hover:bg-slate-blue hover:text-charcoal`}
                    >
                      <Icon className="size-[18px]" />
                    </a>
                  ) : (
                    <span
                      title={`${name} — coming soon`}
                      aria-label={`${name} page coming soon`}
                      role="img"
                      className={`${base} cursor-default text-slate-blue/50`}
                    >
                      <Icon className="size-[18px]" />
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Footer quick links">
          <p className={heading}>Quick Links</p>
          <ul className="mt-5 space-y-3">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={n.href} className={link}>
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href={quoteLink} target="_blank" rel="noopener noreferrer" className={link}>
                Get a Quote
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Footer services">
          <p className={heading}>Services</p>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.id}>
                <a href="#services" className={link}>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={heading}>Contact</p>
          <address className="mt-5 space-y-3 text-sm not-italic text-slate-blue-light/75">
            <p className="font-medium text-white">{contact.person}</p>
            <p>
              <a href={phoneHref} className={link}>{contact.phoneDisplay}</a>
            </p>
            {contact.email && (
              <p>
                <a href={emailHref} className={`${link} break-all`}>{contact.email}</a>
              </p>
            )}
            <p>
              <a href={quoteLink} target="_blank" rel="noopener noreferrer" className={link}>
                WhatsApp: {contact.phoneDisplay}
              </a>
            </p>
            <p>{contact.location.display}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/[0.07]">
        <div className="shell flex flex-col gap-2 py-6 text-xs text-slate-blue/80 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © 2026 Vishnu SR Technologies. All rights reserved.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
