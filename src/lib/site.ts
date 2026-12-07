export type MarketId = "zambia" | "india";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const SITE = {
  name: "TM Digital",
  tagline: "Digital Strategy. Business Growth.",
  description:
    "TM Digital is a business growth and digital marketing company with a Zambia branch for advertising, media and creative work, and an India branch for restaurant marketplace management.",
};

/** Bump when the privacy policy text changes. Stored with every enquiry as the consent version. */
export const PRIVACY_VERSION = "2026-12-draft-1";

/**
 * Contact values. `pending` marks anything the owner still has to confirm.
 * scripts/check-launch.mjs fails the launch check while any entry is pending.
 */
export type ContactValue = { value: string; pending: boolean; note?: string };

export const CONTACTS: Record<
  MarketId,
  { email: ContactValue | null; phone: ContactValue | null; whatsapp: ContactValue | null; location: string | null }
> = {
  zambia: {
    email: { value: "tmdigital.zm@gmail.com", pending: true, note: "Taken from the live Google Site. Confirm it is still the public inbox." },
    phone: {
      value: "+919652963050",
      pending: true,
      note: "The live Zambia site shows a +91 number. Confirm it is intended, or replace with a +260 number.",
    },
    whatsapp: {
      value: "+919652963050",
      pending: true,
      note: "Same number as the phone on the live Zambia site. Confirm.",
    },
    location: "Lusaka, Zambia",
  },
  india: {
    email: null,
    phone: { value: "+919652963050", pending: true, note: "The owner's number from the live Zambia site, shown for India until a separate India number is supplied." },
    whatsapp: { value: "+919652963050", pending: true, note: "Same number as the phone. Replace with a dedicated India number if there is one." },
    location: "Hyderabad, Telangana, India",
  },
};

/** Official social profiles. LinkedIn and YouTube were Academy accounts and were removed. */
export const SOCIALS: { label: string; href: string; market?: MarketId }[] = [
  { label: "Instagram", href: "https://www.instagram.com/tmdigital.in" },
  { label: "Facebook", href: "https://www.facebook.com/share/19zSPHQxq9/" },
];

/** The owner's Google Form for general enquiries. Shown beside the direct contact details. */
export const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSd87-pogAKj0qssIPVHOx5Xc1R2sxiZXCRJQQ9fuop4ScuZkg/viewform";

/**
 * Founder section. Rendered only when approved is true.
 * Thomas Mwiza Matabile, Founder & CEO. The bio was rewritten to describe TM Digital only,
 * with no Academy or training reference. The owner should read and approve it.
 */
export const FOUNDER = {
  approved: true,
  name: "Thomas Mwiza Matabile",
  title: "Founder & CEO",
  bio: [
    "Thomas Mwiza Matabile is the Founder and CEO of TM Digital, a business growth and digital strategy company serving businesses in Zambia and India.",
    "Driven by a passion for innovation and entrepreneurship, he leads TM Digital's practical, measurable approach to marketing: helping businesses attract the right customers, turn attention into enquiries and grow.",
    "His vision is to build a leading business growth company that creates opportunities for the businesses it serves.",
  ] as string[],
  portrait: { src: "/images/founder.webp", alt: "Thomas Mwiza Matabile, Founder and CEO", width: 760, height: 1156 } as null | { src: string; alt: string; width: number; height: number },
};

export const MARKETS: Record<
  MarketId,
  {
    id: MarketId;
    name: string;
    brand: string;
    path: string;
    locale: string;
    cta: string;
    ctaShort: string;
    contactPath: string;
    positioning: string;
  }
> = {
  zambia: {
    id: "zambia",
    name: "Zambia",
    brand: "TM Digital Zambia",
    path: "/zambia",
    locale: "en-ZM",
    cta: "Request a Free Business Growth Audit",
    ctaShort: "Request a free audit",
    contactPath: "/zambia/contact",
    positioning: "Business Growth • Advertising • Media • Creative",
  },
  india: {
    id: "india",
    name: "India",
    brand: "TM Digital India",
    path: "/india",
    locale: "en-IN",
    cta: "Request a Restaurant Marketplace Audit",
    ctaShort: "Request an audit",
    contactPath: "/india/contact",
    positioning: "Restaurant Marketplace Management. Digital Strategy. Business Growth.",
  },
};

export const CORPORATE_NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Our Markets",
    href: "/markets",
    children: [
      { label: "TM Digital Zambia", href: "/zambia" },
      { label: "TM Digital India", href: "/india" },
    ],
  },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const LEGAL_NAV = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
];

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

/** Digits only, for wa.me links. */
export function waDigits(value: string) {
  return value.replace(/[^\d]/g, "");
}
