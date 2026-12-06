export const site = {
  name: "Vishnu SR Technologies",
  legalName: "VISHNU SR TECHNOLOGIES",
  tagline: "Technology • Innovation • Digital Growth",
  description:
    "Vishnu SR Technologies in Chennai, Tamil Nadu builds school and college electronics projects, ESP32 & Arduino IoT systems, home automation, websites, mobile apps, AI automation and digital marketing for students, institutions and businesses.",
  shortDescription:
    "An emerging technology and digital solutions venture from Chennai, turning ideas into practical electronics, software and AI-powered solutions.",
  /**
   * Public URL of the deployed site. Set NEXT_PUBLIC_SITE_URL in your
   * hosting provider (e.g. https://www.yourdomain.com) so canonical URLs,
   * Open Graph tags, sitemap.xml and robots.txt point at the real domain.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  keywords: [
    "Vishnu SR Technologies",
    "electronics projects Chennai",
    "school science exhibition projects",
    "college IoT projects Chennai",
    "final year engineering projects",
    "ESP32 Arduino projects",
    "home automation Chennai",
    "website development Chennai",
    "mobile app development",
    "AI chatbot automation",
    "digital marketing Chennai",
    "social media management",
  ],
} as const;

export const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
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
