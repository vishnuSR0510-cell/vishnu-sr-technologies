import {
  Bot,
  Briefcase,
  CircuitBoard,
  Cpu,
  GraduationCap,
  Globe,
  House,
  Megaphone,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type { StaticImageData } from "next/image";
import svcAi from "@/assets/images/svc-ai.jpg";
import svcBusiness from "@/assets/images/svc-business.jpg";
import svcEmbedded from "@/assets/images/svc-embedded.jpg";
import svcMarketing from "@/assets/images/svc-marketing.jpg";
import svcMobile from "@/assets/images/svc-mobile.jpg";
import svcPrototyping from "@/assets/images/svc-prototyping.jpg";
import svcSmartSpace from "@/assets/images/svc-smart-space.jpg";
import svcWeb from "@/assets/images/svc-web.jpg";

export type Service = {
  id: string;
  title: string;
  /** Name used inside the pre-filled WhatsApp message. */
  enquiryName: string;
  icon: LucideIcon;
  description: string;
  features: string[];
  /** Photograph shown on the service card (Unsplash License, see src/assets/images/CREDITS.md). */
  image: StaticImageData;
  imageAlt: string;
};

export type ServiceCategory = {
  id: "digital" | "electronics" | "training";
  label: string;
  title: string;
  icon: LucideIcon;
  intro: string;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "digital",
    label: "Software & Digital Solutions",
    title: "Digital Products & Business Systems",
    icon: Globe,
    intro:
      "Our primary focus: websites, applications, AI and business technology designed around how your organisation works.",
    services: [
      {
        id: "website-development",
        title: "Website Development",
        enquiryName: "Website Development",
        icon: Globe,
        description:
          "Fast, responsive websites with clear messaging and a considered visual identity for your business.",
        features: [
          "Business Websites",
          "Portfolio Websites",
          "Organisation Websites",
          "Landing Pages",
          "Website Maintenance",
        ],
        image: svcWeb,
        imageAlt: "Laptop on a dark desk showing source code in a code editor",
      },
      {
        id: "mobile-apps",
        title: "Mobile Application Development",
        enquiryName: "Mobile Application Development",
        icon: Smartphone,
        description:
          "Purposeful mobile experiences that make your service, product or workflow easier to access.",
        features: [
          "Business Applications",
          "Service Applications",
          "Android Applications",
          "UI/UX Design",
        ],
        image: svcMobile,
        imageAlt: "Hand holding a smartphone displaying a clean mobile app interface",
      },
      {
        id: "ai-automation",
        title: "AI Solutions & Automation",
        enquiryName: "AI Solutions & Automation",
        icon: Bot,
        description:
          "Useful AI integrations and workflow automation to reduce repetitive work and make everyday operations smoother.",
        features: [
          "AI Chatbots",
          "Customer Enquiry Automation",
          "AI Integrations",
          "Workflow Automation",
        ],
        image: svcAi,
        imageAlt: "Illuminated circuit pattern glowing on a dark surface",
      },
      {
        id: "digital-marketing",
        title: "Digital Marketing & Social Media Management",
        enquiryName: "Digital Marketing & Social Media Management",
        icon: Megaphone,
        description:
          "Helping businesses strengthen their digital presence through strategic marketing and consistent social media management.",
        features: [
          "Instagram Management",
          "Facebook Management",
          "Meta Ads",
          "Google Ads",
          "Social Media Content",
          "Digital Marketing Strategy",
        ],
        image: svcMarketing,
        imageAlt: "Person reviewing social media content on a phone beside a laptop",
      },
      {
        id: "business-technology",
        title: "Business Technology Solutions",
        enquiryName: "Business Technology Solutions",
        icon: Briefcase,
        description:
          "Custom technology solutions designed to simplify business processes and improve operational efficiency.",
        features: [
          "Business Dashboards",
          "Enquiry Management Systems",
          "Custom Applications",
          "Digital Transformation",
          "Technology Consulting",
        ],
        image: svcBusiness,
        imageAlt: "Monitor displaying an analytics dashboard with charts and metrics",
      },
    ],
  },
  {
    id: "electronics",
    label: "Hardware & Electronics Solutions",
    title: "Embedded Systems, IoT & Smart Spaces",
    icon: Cpu,
    intro:
      "Connected devices and practical electronics, supported by software and engineered to solve real-world needs.",
    services: [
      {
        id: "prototyping-stem",
        title: "Electronics Prototyping",
        enquiryName: "Electronics Prototyping",
        icon: CircuitBoard,
        description:
          "Concept models and proof-of-concept builds that make an electronics idea tangible and ready for its next iteration.",
        features: [
          "Proof-of-concept builds",
          "Electronics demonstrations",
          "Arduino-based prototypes",
          "Component selection",
          "Technical project guidance",
        ],
        image: svcPrototyping,
        imageAlt: "Flat lay of electronic components: Arduino board, sensors, servos, LCD and breadboards",
      },
      {
        id: "embedded-iot",
        title: "Embedded Systems & IoT Development",
        enquiryName: "Embedded Systems & IoT Development",
        icon: CircuitBoard,
        description:
          "Custom embedded development connecting microcontrollers, sensors, firmware and applications for practical use cases.",
        features: [
          "ESP32 & Arduino development",
          "Sensor and device integration",
          "Firmware and connectivity",
          "Monitoring and control systems",
          "Connected prototypes",
          "Technical documentation",
        ],
        image: svcEmbedded,
        imageAlt: "Close-up of an Arduino Uno microcontroller board on a dark surface",
      },
      {
        id: "smart-spaces",
        title: "Smart Space Automation",
        enquiryName: "Smart Space Automation",
        icon: House,
        description:
          "Connected control and monitoring for homes and small spaces, designed around practical comfort and efficiency.",
        features: [
          "Lighting and appliance control",
          "Room and environment monitoring",
          "Mobile-based device control",
          "Energy-use visibility",
          "Custom automation routines",
        ],
        image: svcSmartSpace,
        imageAlt: "Smart door lock controlled from a smartphone app",
      },
    ],
  },
  {
    id: "training",
    label: "Technology Training & Education",
    title: "Technology Training & Education",
    icon: GraduationCap,
    intro:
      "Practical, project-based programs that build real skills across software, electronics and connected technology.",
    services: [
      {
        id: "technology-training",
        title: "Technology Training & Education",
        enquiryName: "Technology Training & Education",
        icon: GraduationCap,
        description:
          "Hands-on learning through practical projects in web development, electronics, embedded systems, IoT and robotics.",
        features: [
          "Website development",
          "Web technologies",
          "Electronics & embedded systems",
          "IoT development",
          "Robotics & electronics projects",
          "Practical project-based learning",
        ],
        image: svcPrototyping,
        imageAlt: "Electronics components arranged on a workbench for hands-on technology projects",
      },
    ],
  },
];

export const enquiryServiceOptions = [
  "Website Development",
  "Mobile Application Development",
  "AI Solutions & Automation",
  "Digital Marketing & Social Media Management",
  "Business Technology Solutions",
  "Electronics Prototyping",
  "Embedded Systems & IoT Development",
  "Smart Space Automation",
  "Technology Training & Education",
  "Other",
] as const;
