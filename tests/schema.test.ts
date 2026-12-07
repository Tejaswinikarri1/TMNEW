import { describe, expect, it } from "vitest";
import { enquirySchema } from "../src/lib/enquiries/schema";

const zambia = {
  market: "zambia",
  businessName: "  Chola Hardware ",
  contactName: "Chola M",
  email: "  Chola@Example.COM ",
  phone: "+260 97 123-4567",
  location: "Lusaka",
  industry: "Retail",
  website: "cholahardware.example",
  challenge: "We get walk-ins but few online enquiries.",
  services: ["Digital marketing", "Digital marketing"],
  consent: true,
};

const india = {
  market: "india",
  businessName: "Spice Route",
  contactName: "Anil",
  email: "anil@example.in",
  phone: "+91 98765 43210",
  location: "Hyderabad",
  outlets: "3",
  swiggyLink: "",
  zomatoLink: "https://www.zomato.com/hyderabad/spice-route",
  challenge: "Menu is out of date on both apps.",
  services: ["Menu optimisation"],
  consent: true,
};

describe("enquiry schema", () => {
  it("normalizes a valid Zambia enquiry", () => {
    const r = enquirySchema.safeParse(zambia);
    expect(r.success).toBe(true);
    if (!r.success || r.data.market !== "zambia") return;
    expect(r.data.businessName).toBe("Chola Hardware");
    expect(r.data.email).toBe("chola@example.com");
    expect(r.data.phone).toBe("+260971234567");
    expect(r.data.website).toBe("https://cholahardware.example");
    expect(r.data.services).toEqual(["Digital marketing"]);
  });

  it("accepts a valid India enquiry and coerces outlets", () => {
    const r = enquirySchema.safeParse(india);
    expect(r.success).toBe(true);
    if (r.success && r.data.market === "india") expect(r.data.outlets).toBe(3);
  });

  it("rejects an unknown market", () => {
    expect(enquirySchema.safeParse({ ...zambia, market: "kenya" }).success).toBe(false);
  });

  it("rejects a service that is not on the allow-list", () => {
    expect(enquirySchema.safeParse({ ...zambia, services: ["Hacking"] }).success).toBe(false);
  });

  it("rejects a Zambia service on the India form", () => {
    expect(enquirySchema.safeParse({ ...india, services: ["Outdoor advertising"] }).success).toBe(false);
  });

  it("requires consent", () => {
    expect(enquirySchema.safeParse({ ...zambia, consent: false }).success).toBe(false);
  });

  it("rejects non-http links", () => {
    expect(enquirySchema.safeParse({ ...zambia, website: "javascript:alert(1)" }).success).toBe(false);
  });

  it("rejects zero or fractional outlets", () => {
    expect(enquirySchema.safeParse({ ...india, outlets: "0" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...india, outlets: "2.5" }).success).toBe(false);
  });

  it("rejects an invalid email and a short phone", () => {
    expect(enquirySchema.safeParse({ ...india, email: "not-an-email" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...india, phone: "123" }).success).toBe(false);
  });

  it("ignores a client supplied recipient", () => {
    const r = enquirySchema.safeParse({ ...india, to: "attacker@example.com", recipient: "attacker@example.com" });
    expect(r.success).toBe(true);
    if (r.success) expect(Object.keys(r.data)).not.toContain("to");
  });

  it("accepts a filled honeypot so bots see no error (the route drops it)", () => {
    const r = enquirySchema.safeParse({ ...india, nickname: "bot" });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.nickname).toBe("bot");
  });

  it("limits text length", () => {
    expect(enquirySchema.safeParse({ ...india, challenge: "x".repeat(1501) }).success).toBe(false);
  });
});

describe("phone numbers", () => {
  const indiaWith = (phone: string) => enquirySchema.safeParse({ ...india, phone });
  const zambiaWith = (phone: string) => enquirySchema.safeParse({ ...zambia, phone });
  const phoneOf = (r: ReturnType<typeof indiaWith>) => (r.success ? r.data.phone : null);

  it("accepts Indian mobiles in common forms and saves +91XXXXXXXXXX", () => {
    for (const p of ["+91 98765 43210", "9876543210", "09876543210", "919876543210", "+91-98765-43210", "0091 6000000000"]) {
      expect(phoneOf(indiaWith(p)), p).toMatch(/^\+91[6-9]\d{9}$/);
    }
  });
  it("rejects Indian numbers that are not 10 digits starting 6 to 9", () => {
    for (const p of ["+91 12345 67890", "+91 5987654321", "+91 98765 4321", "+91 98765 432101", "+1 9876543210", "98765abcde", "+91+9876543210", ""]) {
      expect(indiaWith(p).success, p).toBe(false);
    }
  });
  it("accepts Zambian numbers and saves +260XXXXXXXXX", () => {
    for (const p of ["+260 977 123 456", "0977123456", "260977123456", "+260 211 234 567"]) {
      expect(phoneOf(zambiaWith(p)), p).toMatch(/^\+260[279]\d{8}$/);
    }
  });
  it("rejects bad Zambian numbers", () => {
    for (const p of ["+260 177 123 456", "+260 97 123 45", "+91 98765 43210", "0977"]) {
      expect(zambiaWith(p).success, p).toBe(false);
    }
  });
});

describe("email repeats", () => {
  it("treats +tags, dots in Gmail and case as the same address", async () => {
    const { emailKey } = await import("../src/lib/enquiries/store");
    expect(emailKey("Anil@Example.com")).toBe("anil@example.com");
    expect(emailKey("anil+menu@example.com")).toBe("anil@example.com");
    expect(emailKey("a.n.i.l+x@gmail.com")).toBe("anil@gmail.com");
    expect(emailKey("anil@googlemail.com")).toBe("anil@gmail.com");
  });
});

describe("email format", () => {
  it("rejects characters that could add a second recipient", () => {
    for (const e of ['a"b,c@x.com', "a b@x.com", "a<b>@x.com", "a;b@x.com", "a@b", "a@-b.com"]) {
      expect(enquirySchema.safeParse({ ...india, email: e }).success, e).toBe(false);
    }
    for (const e of ["anil@example.in", "a.b+c@sub.example.co.zm"]) {
      expect(enquirySchema.safeParse({ ...india, email: e }).success, e).toBe(true);
    }
  });
});
