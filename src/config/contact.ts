/**
 * Single source of truth for every contact detail on the website.
 * Every component (header, service cards, contact section, footer,
 * floating WhatsApp button, structured data) reads from here.
 */
export const contact = {
  person: "Vishnu Chandrasekaran",
  company: "Vishnu SR Technologies",
  /**
   * Business WhatsApp / phone number in international format,
   * digits only (country code + number, no "+", spaces or dashes).
   * Example format for India: "91" followed by the 10-digit mobile number.
   */
  whatsappNumber: "919176860553",
  /** Human-readable version of the same number, shown on the page. */
  phoneDisplay: "+91 91768 60553",
  /**
   * Business email. Leave empty to hide email everywhere on the site;
   * add it here (e.g. "hello@yourdomain.com") and it appears automatically.
   */
  email: "" as string,
  location: {
    city: "Chennai",
    region: "Tamil Nadu",
    country: "India",
    countryCode: "IN",
    display: "Chennai, Tamil Nadu, India",
  },
} as const;

/** tel: link built from the same WhatsApp number. */
export const phoneHref = `tel:+${contact.whatsappNumber}`;
export const emailHref = contact.email ? `mailto:${contact.email}` : "";
