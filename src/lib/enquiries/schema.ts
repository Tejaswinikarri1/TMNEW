import { z } from "zod";
import {
  INDIA_SERVICES,
  ZAMBIA_BUDGETS,
  ZAMBIA_INDUSTRIES,
  ZAMBIA_SERVICES,
} from "./fields";

const clean = (max: number) =>
  z
    .string()
    .transform((v) => v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim())
    .pipe(z.string().max(max, `Keep this under ${max} characters`));

const requiredText = (max: number, label: string) => clean(max).pipe(z.string().min(1, `${label} is required`));

const email = clean(200)
  .transform((v) => v.toLowerCase())
  .pipe(z.string().min(1, "Email address is required").regex(/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/, "Enter a valid email address"));

/**
 * Phone numbers are checked per market and saved in one format.
 * India: +91 then exactly 10 digits, the first one 6, 7, 8 or 9. Accepts 9876543210, 09876543210,
 *        919876543210 and +91 98765 43210, and saves +919876543210.
 * Zambia: +260 then exactly 9 digits, the first one 2 (landline), 7 or 9 (mobile). Accepts 0977123456,
 *        260977123456 and +260 977 123 456, and saves +260977123456.
 */
const digitsOnly = (v: string) => v.replace(/[\s().-]/g, "");

function marketPhone(code: string, national: RegExp, length: number, example: string, label: string) {
  return clean(30)
    .transform((v) => digitsOnly(v))
    .pipe(z.string().min(1, "Phone number is required"))
    .transform((v) => {
      let d = v;
      if (d.startsWith("+")) d = d.slice(1);
      else if (d.startsWith("00")) d = d.slice(2);
      if (d.startsWith(code) && d.length === code.length + length) d = d.slice(code.length);
      else if (d.startsWith("0") && d.length === length + 1) d = d.slice(1);
      return { raw: v, national: d };
    })
    .refine((v) => /^\d+$/.test(v.national) && v.national.length === length && national.test(v.national) && !v.raw.slice(1).includes("+"), {
      message: `Enter a valid ${label} number, for example ${example}`,
    })
    .transform((v) => `+${code}${v.national}`);
}

const indiaPhone = marketPhone("91", /^[6-9]\d{9}$/, 10, "+91 98765 43210", "Indian mobile");
const zambiaPhone = marketPhone("260", /^[279]\d{8}$/, 9, "+260 977 123 456", "Zambian");

/** Optional http(s) URL. A missing scheme is added. Anything else is rejected. */
const optionalUrl = clean(300)
  .transform((v) => (v && !/^[a-z][a-z0-9+.-]*:/i.test(v) ? `https://${v}` : v))
  .pipe(
    z.string().refine(
      (v) => {
        if (v === "") return true;
        try {
          const u = new URL(v);
          return (u.protocol === "http:" || u.protocol === "https:") && u.hostname.includes(".");
        } catch {
          return false;
        }
      },
      { message: "Enter a valid link, for example https://example.com" },
    ),
  )
  .optional()
  .default("");

const services = (allowed: readonly string[]) =>
  z
    .array(z.string())
    .max(allowed.length)
    .default([])
    .refine((arr) => arr.every((s) => allowed.includes(s)), { message: "Choose from the listed services" })
    .transform((arr) => Array.from(new Set(arr)));

const shared = {
  businessName: requiredText(120, "Business name"),
  contactName: requiredText(100, "Your name"),
  email,
  challenge: requiredText(1500, "This field"),
  consent: z.literal(true, { error: "You need to agree to the Privacy Policy to continue" }),
  /**
   * Honeypot. Real visitors never see or fill it. It is accepted here on purpose so a bot gets
   * no validation error; the route handler drops the request quietly when it is not empty.
   */
  nickname: z.string().max(200).optional().default(""),
  turnstileToken: z.string().max(4096).optional().default(""),
};

export const zambiaSchema = z.object({
  market: z.literal("zambia"),
  ...shared,
  phone: zambiaPhone,
  location: requiredText(120, "Location"),
  industry: z.enum(ZAMBIA_INDUSTRIES, { error: "Choose an industry" }),
  website: optionalUrl,
  googleProfile: optionalUrl,
  socialLinks: clean(600).optional().default(""),
  services: services(ZAMBIA_SERVICES),
  budget: z
    .enum(ZAMBIA_BUDGETS)
    .optional()
    .or(z.literal("").transform(() => undefined)),
});

export const indiaSchema = z.object({
  market: z.literal("india"),
  ...shared,
  phone: indiaPhone,
  location: requiredText(160, "Restaurant location"),
  outlets: z.coerce
    .number({ error: "Enter the number of outlets" })
    .int("Use a whole number")
    .min(1, "At least 1 outlet")
    .max(5000, "That number looks too high"),
  swiggyLink: optionalUrl,
  zomatoLink: optionalUrl,
  services: services(INDIA_SERVICES),
});

/** The market field picks the schema. Unknown markets are rejected. */
export const enquirySchema = z.discriminatedUnion("market", [zambiaSchema, indiaSchema]);

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
