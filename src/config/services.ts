import {
  Bot,
  Briefcase,
  CircuitBoard,
  Cpu,
  Globe,
  House,
  Megaphone,
  School,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  title: string;
  /** Name used inside the pre-filled WhatsApp message. */
  enquiryName: string;
  icon: LucideIcon;
  description: string;
  features: string[];
};

export type ServiceCategory = {
  id: "digital" | "electronics";
  label: string;
  title: string;
  icon: LucideIcon;
  intro: string;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "digital",
    label: "Category A",
    title: "Digital & Technology Solutions",
    icon: Globe,
    intro:
      "Websites, applications, automation and marketing that help businesses and institutions work smarter online.",
    services: [
      {
        id: "website-development",
        title: "Website Development",
        enquiryName: "Website Development",
        icon: Globe,
        description:
          "Modern, responsive and professional websites designed to establish your online presence and grow your business.",
        features: [
          "Business Websites",
          "Portfolio Websites",
          "Educational Websites",
          "Landing Pages",
          "Website Maintenance",
        ],
      },
      {
        id: "mobile-apps",
        title: "Mobile Application Development",
        enquiryName: "Mobile Application Development",
        icon: Smartphone,
        description:
          "User-friendly mobile applications designed to connect businesses and learners with the people they serve.",
        features: [
          "Business Applications",
          "Educational Applications",
          "Android Applications",
          "UI/UX Design",
        ],
      },
      {
        id: "ai-automation",
        title: "AI Solutions & Automation",
        enquiryName: "AI Solutions & Automation",
        icon: Bot,
        description:
          "Smart AI-powered solutions and automation systems that simplify repetitive tasks and improve how you operate.",
        features: [
          "AI Chatbots",
          "Customer Enquiry Automation",
          "AI Integrations",
          "Workflow Automation",
        ],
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
      },
    ],
  },
  {
    id: "electronics",
    label: "Category B",
    title: "Electronics & Engineering Solutions",
    icon: Cpu,
    intro:
      "Hands-on electronics, embedded systems and automation projects for students, institutions and homes.",
    services: [
      {
        id: "school-projects",
        title: "School Projects",
        enquiryName: "School Electronics Project",
        icon: School,
        description:
          "Innovative, educational electronics projects that help school students understand practical science and emerging technology.",
        features: [
          "Science Exhibition Projects",
          "Basic Electronics",
          "Arduino Projects",
          "STEM Models",
          "Working Science Models",
        ],
      },
      {
        id: "college-projects",
        title: "College Projects",
        enquiryName: "College Electronics Project",
        icon: CircuitBoard,
        description:
          "Practical engineering and electronics project development for college students, with guidance on hardware and software integration.",
        features: [
          "IoT Projects",
          "Embedded Systems",
          "ESP32 & Arduino",
          "Smart Monitoring Systems",
          "Automation Projects",
          "Final-Year Engineering Projects",
        ],
      },
      {
        id: "home-automation",
        title: "Home Automation Projects",
        enquiryName: "Home Automation",
        icon: House,
        description:
          "Smart home solutions that bring convenience, automation and intelligent control to everyday environments.",
        features: [
          "Smart Lighting",
          "Fan & Appliance Automation",
          "IoT Home Monitoring",
          "Energy Monitoring",
          "Mobile-Based Device Control",
        ],
      },
    ],
  },
];

export const enquiryServiceOptions = [
  "School Electronics Project",
  "College Electronics Project",
  "Home Automation",
  "Website Development",
  "Mobile Application",
  "AI & Automation",
  "Digital Marketing",
  "Social Media Management",
  "Business Technology Solutions",
  "Other",
] as const;
