import { contact } from "@/config/contact";
import { serviceCategories } from "@/config/services";
import { site } from "@/config/site";

/** LocalBusiness JSON-LD for search engines (Chennai, Tamil Nadu, India). */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#business`,
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    image: `${site.url}/opengraph-image`,
    logo: `${site.url}/icon.svg`,
    telephone: `+${contact.whatsappNumber}`,
    ...(contact.email ? { email: contact.email } : {}),
    founder: { "@type": "Person", name: contact.person },
    address: {
      "@type": "PostalAddress",
      addressLocality: contact.location.city,
      addressRegion: contact.location.region,
      addressCountry: contact.location.countryCode,
    },
    areaServed: [
      { "@type": "City", name: "Chennai" },
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Technology services",
      itemListElement: serviceCategories.flatMap((c) =>
        c.services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.description },
        })),
      ),
    },
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped is safe to inline.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
