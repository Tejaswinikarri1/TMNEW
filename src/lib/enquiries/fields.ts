import type { MarketId } from "@/lib/site";

/** Allow-lists. The server validates against these, never against client-supplied labels. */
export const ZAMBIA_INDUSTRIES = [
  "Retail",
  "Restaurants",
  "Hospitality",
  "Real Estate",
  "Education",
  "Healthcare",
  "Automotive",
  "Construction",
  "Professional Services",
  "Tourism",
  "E-commerce",
  "Financial Services",
  "Events",
  "Technology",
  "Other",
] as const;

export const ZAMBIA_SERVICES = [
  "Digital marketing",
  "Media and advertising",
  "Outdoor advertising",
  "Creative and content",
  "Events and activations",
  "Business growth strategy",
  "Not sure yet",
] as const;

export const INDIA_SERVICES = [
  "Marketplace management",
  "Menu optimisation",
  "Customer experience",
  "Marketplace advertising",
  "Restaurant growth",
  "Analytics and reporting",
  "Not sure yet",
] as const;

export const ZAMBIA_BUDGETS = ["Not sure yet", "Under K5,000 a month", "K5,000 to K20,000 a month", "Over K20,000 a month"] as const;

export type FieldDef = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "url" | "number" | "textarea" | "select" | "checkboxes";
  required: boolean;
  hint?: string;
  autoComplete?: string;
  options?: readonly string[];
  maxLength?: number;
  inputMode?: "numeric" | "tel" | "email" | "url";
};

export const FORM_CONFIG: Record<
  MarketId,
  { formType: string; heading: string; intro: string; submit: string; fields: FieldDef[]; success: { heading: string; text: string } }
> = {
  zambia: {
    formType: "zambia-business-growth-audit",
    heading: "Request a free business growth audit",
    intro: "Tell us about the business. We will review the request and get back to you. No obligation.",
    submit: "Request My Free Business Growth Audit",
    fields: [
      { name: "businessName", label: "Business name", type: "text", required: true, autoComplete: "organization", maxLength: 120 },
      { name: "contactName", label: "Your name", type: "text", required: true, autoComplete: "name", maxLength: 100 },
      { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email", inputMode: "email", maxLength: 200 },
      {
        name: "phone",
        label: "Phone or WhatsApp",
        type: "tel",
        required: true,
        autoComplete: "tel",
        inputMode: "tel",
        hint: "Zambian number, for example +260 977 123 456.",
        maxLength: 30,
      },
      { name: "location", label: "Business location or city", type: "text", required: true, autoComplete: "address-level2", maxLength: 120 },
      { name: "industry", label: "Industry", type: "select", required: true, options: ZAMBIA_INDUSTRIES },
      { name: "website", label: "Website", type: "url", required: false, inputMode: "url", hint: "Optional", maxLength: 300 },
      { name: "googleProfile", label: "Google Business Profile link", type: "url", required: false, inputMode: "url", hint: "Optional", maxLength: 300 },
      { name: "socialLinks", label: "Social media links", type: "textarea", required: false, hint: "Optional. One link per line.", maxLength: 600 },
      { name: "challenge", label: "Main business or marketing challenge", type: "textarea", required: true, maxLength: 1500 },
      { name: "services", label: "Services of interest", type: "checkboxes", required: false, options: ZAMBIA_SERVICES },
      { name: "budget", label: "Monthly marketing budget", type: "select", required: false, options: ZAMBIA_BUDGETS, hint: "Optional" },
    ],
    success: {
      heading: "Request received",
      text: "Thank you. The TM Digital Zambia team will review your request and get in touch.",
    },
  },
  india: {
    formType: "india-restaurant-marketplace-audit",
    heading: "Request a restaurant marketplace audit",
    intro: "Tell us about the restaurant and the outlets. Do not share marketplace passwords or login details in this form.",
    submit: "Request a Restaurant Marketplace Audit",
    fields: [
      { name: "businessName", label: "Restaurant or business name", type: "text", required: true, autoComplete: "organization", maxLength: 120 },
      { name: "contactName", label: "Your name", type: "text", required: true, autoComplete: "name", maxLength: 100 },
      {
        name: "phone",
        label: "Phone number",
        type: "tel",
        required: true,
        autoComplete: "tel",
        inputMode: "tel",
        hint: "10-digit Indian mobile number starting 6, 7, 8 or 9, for example +91 98765 43210.",
        maxLength: 30,
      },
      { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email", inputMode: "email", maxLength: 200 },
      { name: "location", label: "Restaurant location", type: "text", required: true, autoComplete: "address-level2", maxLength: 160 },
      { name: "outlets", label: "Number of outlets", type: "number", required: true, inputMode: "numeric", hint: "A whole number, for example 3." },
      { name: "swiggyLink", label: "Swiggy listing link", type: "url", required: false, inputMode: "url", hint: "Optional, leave empty if not listed", maxLength: 300 },
      { name: "zomatoLink", label: "Zomato listing link", type: "url", required: false, inputMode: "url", hint: "Optional, leave empty if not listed", maxLength: 300 },
      { name: "challenge", label: "Main operational challenges", type: "textarea", required: true, maxLength: 1500 },
      { name: "services", label: "Services of interest", type: "checkboxes", required: false, options: INDIA_SERVICES },
    ],
    success: {
      heading: "Request received",
      text: "Thank you. The TM Digital India team has your request and will review it. Your restaurant's listings have not been audited yet.",
    },
  },
};
