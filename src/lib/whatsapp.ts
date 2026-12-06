import { contact } from "@/config/contact";

/**
 * Builds an official WhatsApp click-to-chat link
 * (https://faq.whatsapp.com/5913398998672934) for the business number.
 * WhatsApp opens with the message pre-filled; the visitor presses Send.
 */
export function whatsappLink(message: string): string {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const quoteMessage =
  "Hi Vishnu! I visited your Vishnu SR Technologies website and I'm interested in your services. I would like to discuss my requirements. Please contact me.";

export function serviceMessage(service: string): string {
  return `Hi Vishnu! I visited your Vishnu SR Technologies website and I'm interested in your ${service} service. I would like to discuss my requirements. Please contact me.`;
}

export type Enquiry = {
  name: string;
  phone: string;
  email: string;
  service: string;
  details: string;
};

export function enquiryMessage(e: Enquiry): string {
  return [
    "Hi Vishnu! I found your website and would like to enquire about your services.",
    "",
    `Name: ${e.name.trim()}`,
    `Phone: ${e.phone.trim()}`,
    `Email: ${e.email.trim() || "Not provided"}`,
    `Service: ${e.service}`,
    `Project Details: ${e.details.trim()}`,
    "",
    "Please contact me regarding this enquiry.",
  ].join("\n");
}

export const quoteLink = whatsappLink(quoteMessage);
