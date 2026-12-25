import { contact, emailHref, phoneHref } from "@/config/contact";
import { serviceCategories } from "@/config/services";
import { navItems, site, socials } from "@/config/site";
import { quoteLink } from "@/lib/whatsapp";
import { socialIcons } from "./icons/BrandIcons";
import { ArrowGlyph, ButtonLink } from "./ui/Button";
import { Logo } from "./ui/Logo";

const heading = "font-mono text-[11px] uppercase tracking-[0.2em] text-ink-400";
const link = "text-sm text-ink-300 transition-colors duration-300 hover:text-white";

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-white" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Site footer
      </h2>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass-400/40 to-transparent" />

      {/* CTA band */}
      <div className="shell flex flex-col gap-8 border-b border-white/[0.08] py-14 md:flex-row md:items-center md:justify-between lg:py-16">
        <p className="max-w-xl text-balance font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
          Have an idea worth building? <span className="text-ink-400">Let&apos;s talk it through.</span>
        </p>
        <ButtonLink href={quoteLink} external variant="primary" size="lg" className="shrink-0" aria-label="Start a project on WhatsApp (opens in a new tab)">
          Start a project
          <ArrowGlyph diagonal />
        </ButtonLink>
      </div>

      <div className="shell grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1.2fr_1fr] lg:gap-10 lg:py-16">
        <div className="sm:col-span-2 lg:col-span-1">
          <a href="#home" aria-label={`${site.name}, back to top`} className="inline-block rounded-xl">
            <Logo />
          </a>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-400">{site.shortDescription}</p>
          <ul className="mt-7 flex gap-2.5" aria-label="Social media">
            {socials.map(({ name, href }) => {
              const Icon = socialIcons[name];
              const base = "flex size-10 items-center justify-center rounded-full border border-white/10 transition-colors duration-300";
              return (
                <li key={name}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${site.name} on ${name}`}
                      className={`${base} text-ink-200 hover:border-brass-400 hover:bg-brass-400 hover:text-ink-950`}
                    >
                      <Icon className="size-[17px]" />
                    </a>
                  ) : (
                    <span title={`${name}: coming soon`} aria-label={`${name} page coming soon`} role="img" className={`${base} cursor-default text-ink-600`}>
                      <Icon className="size-[17px]" />
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Footer">
          <p className={heading}>Company</p>
          <ul className="mt-5 space-y-3">
            <li>
              <a href="#home" className={link}>
                Home
              </a>
            </li>
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={n.href} className={link}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer services">
          <p className={heading}>Services</p>
          <ul className="mt-5 space-y-3">
            {serviceCategories
              .flatMap((c) => c.services)
              .map((s) => (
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
          <address className="mt-5 space-y-3 text-sm not-italic text-ink-300">
            <p className="font-medium text-white">{contact.person}</p>
            <p>
              <a href={phoneHref} className={link}>
                {contact.phoneDisplay}
              </a>
            </p>
            {contact.email && (
              <p>
                <a href={emailHref} className={`${link} break-all`}>
                  {contact.email}
                </a>
              </p>
            )}
            <p>
              <a href={quoteLink} target="_blank" rel="noopener noreferrer" className={link}>
                WhatsApp us
              </a>
            </p>
            <p>{contact.location.display}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/[0.08]">
        <div className="shell flex flex-col gap-2 py-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
