export type Section =
  | { kind: "list"; heading: string; intro?: string; items: string[] }
  | { kind: "groups"; heading: string; intro?: string; groups: { title: string; items: string[] }[] }
  | { kind: "steps"; heading: string; intro?: string; steps: { title: string; text: string }[] }
  | { kind: "cards"; heading: string; intro?: string; cards: { title: string; text: string }[] }
  | { kind: "note"; heading: string; text: string[] }
  | { kind: "plans"; heading: string; intro?: string; plans: { name: string; text: string }[]; footnote: string };

export type ServicePage = {
  slug: string;
  nav: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  sections: Section[];
  related: string[];
  /** Optional override for the closing call to action */
  closing?: { heading: string; text: string };
};
