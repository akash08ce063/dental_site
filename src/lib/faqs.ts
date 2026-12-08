import { transitionText } from "@/lib/site";

export type Faq = {
  q: string;
  a?: string;
  link?: { href: string; label: string };
};

export const faqs: Faq[] = [
  {
    q: "Has the practice changed ownership?",
    a: transitionText,
  },
  {
    q: "Are new patients welcome?",
    a: "Yes. Contact us to arrange a visit.",
  },
  {
    q: "What if I feel anxious?",
    a: "Let us know so we can discuss your concerns and plan a comfortable visit.",
  },
  {
    q: "How do I ask about insurance?",
    link: { href: "/insurance", label: "See insurance and payment information" },
  },
];
