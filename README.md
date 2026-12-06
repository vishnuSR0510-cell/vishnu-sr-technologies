# Vishnu SR Technologies — Company Website

Technology • Innovation • Digital Growth

Single-page company website for Vishnu SR Technologies (Chennai, Tamil Nadu, India). It uses Next.js (App Router), TypeScript, Tailwind CSS v4, Motion for React and Lucide icons. All enquiries go to WhatsApp. There is no backend or database.

## Requirements

- Node.js 20.9 or newer (tested on Node 22)
- npm

## Install and run

```bash
npm install
npm run dev          # http://localhost:3000
```

## Quality checks and production build

```bash
npx tsc --noEmit     # TypeScript
npm run lint         # ESLint
npm run build        # production build
npm start            # serve the production build
```

## Configuration — edit these files, not the components

| File | What it controls |
| --- | --- |
| `src/config/contact.ts` | WhatsApp/phone number, email, founder, location. **The single source** for every WhatsApp link. |
| `src/config/site.ts` | Site name, tagline, SEO description, keywords, nav items, social profile URLs |
| `src/config/services.ts` | All service cards and the enquiry form's service dropdown |
| `src/lib/whatsapp.ts` | Pre-filled WhatsApp message templates (quote, per-service, enquiry form) |

- **Email:** `email` is empty, so the email is hidden everywhere. Set it in `contact.ts` and it shows up in the contact section, footer and structured data.
- **Social links:** leave a URL empty and its icon shows as "coming soon". Add the URL in `site.ts` and the icon becomes a link.
- **Domain:** set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.yourdomain.com`) in your hosting environment. Canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt` all use it.

## How WhatsApp enquiries work

Every enquiry action opens the official click-to-chat URL `https://wa.me/<number>?text=<message>` with the message already filled in. Message text is encoded with `encodeURIComponent`.

- **Get a Quote** (header, hero, mobile menu, contact, floating button): general enquiry message
- **Enquire Now** on each service card: the message names that service
- **Enquiry form**: validates the fields, then builds a message with name, phone, email, service and project details

WhatsApp opens with the message ready to go. **The visitor must press Send.** Nothing is sent automatically, and nothing is stored on the website.

## Deployment

### Vercel (recommended)

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. The framework is detected automatically.
3. Under Environment Variables, add `NEXT_PUBLIC_SITE_URL` = your domain.
4. Deploy, then attach your custom domain under **Settings → Domains**.

### Any Node.js host

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://www.yourdomain.com npm run build
npm start -- -p 3000
```

## Project structure

```
src/
  app/            layout (fonts, metadata), page, globals.css, sitemap, robots, OG image, icon
  components/     Header, Hero, About, Services, ServiceCard, WhyChooseUs, Contact,
                  EnquiryForm, Footer, WhatsAppButton, StructuredData, MotionProvider
    ui/           Logo, Button, Reveal, SectionHeading
    icons/        WhatsApp + social brand icons
    visuals/      Hero composition (Laptop, DevBoard, HeroVisual)
  config/         site.ts, contact.ts, services.ts
  lib/            whatsapp.ts, cn.ts
public/images/    workspace.svg (About section artwork)
```
