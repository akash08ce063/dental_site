import {
  Baby,
  HeartPulse,
  ShieldCheck,
  Siren,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  /* Card text and the first paragraph of the service page. */
  summary: string;
  seoTitle: string;
  metaDescription: string;
};

/* Second paragraph shown on every service page. */
export const serviceClosing = "Our dentists will discuss your needs and suitable options during your visit.";

export const services: Service[] = [
  {
    slug: "preventive",
    title: "General & Preventive Dentistry",
    icon: ShieldCheck,
    summary:
      "Regular examinations, hygiene appointments and preventive guidance to help maintain oral health.",
    seoTitle: "Dental Exams & Cleanings in Beeton | Smile Hive Dental Beeton",
    metaDescription:
      "Personalized preventive dentistry, dental examinations and professional cleanings near Beeton, Alliston, Tottenham, Cookstown and Bond Head.",
  },
  {
    slug: "restorative",
    title: "Restorative Dentistry",
    icon: Wrench,
    summary:
      "Discuss ways to repair damaged teeth and restore comfortable function, preserving natural teeth where possible.",
    seoTitle: "Restorative Dentistry in Beeton & New Tecumseth | Smile Hive Dental Beeton",
    metaDescription:
      "Explore restorative dental treatment options for damaged, decayed and missing teeth near Beeton, Alliston, Tottenham, Cookstown and surrounding communities.",
  },
  {
    slug: "cosmetic",
    title: "Cosmetic Dentistry",
    icon: Sparkles,
    summary: "Explore treatment choices based on your individual smile goals.",
    seoTitle: "Cosmetic Dentistry in Beeton | Smile Hive Dental Beeton",
    metaDescription:
      "Explore personalized cosmetic dental treatment options near Beeton, Alliston, Tottenham, Cookstown, Bradford and Schomberg.",
  },
  {
    slug: "childrens",
    title: "Children’s Dentistry",
    icon: Baby,
    summary: "Gentle, age-appropriate dental care and positive early experiences for children.",
    seoTitle: "Children's Dentist in Beeton & New Tecumseth | Smile Hive Dental Beeton",
    metaDescription:
      "Gentle, age-appropriate children's dental care for families in Beeton, Alliston, Tottenham, Cookstown, Bond Head and surrounding communities.",
  },
  {
    slug: "gum-and-surgical",
    title: "Gum Health & Oral Surgery",
    icon: HeartPulse,
    summary:
      "Assessment of gum health and discussion of treatment or surgical options as appropriate.",
    seoTitle: "Gum Disease Treatment & Dental Extractions in Beeton | Smile Hive Dental Beeton",
    metaDescription:
      "Explore gum health assessments, periodontal care and oral surgery treatment options near Beeton, Alliston, Tottenham and New Tecumseth.",
  },
  {
    slug: "emergencies",
    title: "Emergency Dentistry",
    icon: Siren,
    summary: "Contact our office for unexpected dental concerns and appointment availability.",
    seoTitle: "Emergency Dentist in Beeton & New Tecumseth | Smile Hive Dental Beeton",
    metaDescription:
      "Experiencing dental pain, a broken tooth or swelling? Contact Smile Hive Dental Beeton at 905-729-2222 for emergency appointment availability.",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
