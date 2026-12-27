export const site = {
  name: "Vishnu SR Technologies",
  legalName: "VISHNU SR TECHNOLOGIES",
  tagline: "Digital Solutions • Technology • Engineering",
  description:
    "Vishnu SR Technologies in Chennai, Tamil Nadu builds business websites, mobile applications, AI-powered workflows, digital systems, embedded products and IoT solutions.",
  shortDescription:
    "A Chennai-based digital solutions and technology company building software, business systems and connected hardware.",
  /**
   * Public URL of the deployed site. Set NEXT_PUBLIC_SITE_URL in your
   * hosting provider (e.g. https://www.yourdomain.com) so canonical URLs,
   * Open Graph tags, sitemap.xml and robots.txt point at the real domain.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://vishnu-sr-technologies.web.app").replace(/\/$/, ""),
  keywords: [
    "Vishnu SR Technologies",
    "website development Chennai",
    "mobile app development",
    "AI chatbot automation",
    "digital marketing Chennai",
    "social media management",
    "business technology solutions",
    "technology training Chennai",
    "electronics projects Chennai",
    "embedded systems Chennai",
    "IoT development Chennai",
    "electronics prototyping",
    "ESP32 Arduino projects",
    "home automation Chennai",
  ],
} as const;

export const navItems = [
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Solutions", href: "#solutions", id: "solutions" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

/**
 * Social profiles. Leave a URL empty until the profile exists:
 * the icon is then shown as "coming soon" instead of linking anywhere.
 */
export const socials = [
  { name: "Instagram", href: "" },
  { name: "Facebook", href: "" },
  { name: "LinkedIn", href: "" },
  { name: "YouTube", href: "" },
] as const;

export type SocialName = (typeof socials)[number]["name"];
