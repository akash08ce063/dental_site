import type { Metadata } from "next";

import { BookButton, CtaBand, Eyebrow, PageHero, Prose } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Our Story | Smile Hive Dental Beeton, Formerly Dr. Ian Lo’s Practice" },
  description:
    "Discover the story of Smile Hive Dental Beeton, formerly Dr. Ian Lo’s dental practice, and our continued commitment to families across New Tecumseth.",
  alternates: { canonical: "/about/our-story" },
};

const chapters = [
  {
    title: "Continuing a tradition of care",
    text: [
      "The transition to Smile Hive Dental Beeton represents a thoughtful evolution of an established community dental practice.",
      "Dr. Ian Lo continues to practise alongside Dr. Heena Patel on a reduced schedule, allowing him more time to spend with his family, travel and focus on his personal well-being.",
      "Together, our dentists and dedicated team remain committed to the relationships, values and personalized care that have defined the practice over the years.",
    ],
  },
  {
    title: "A vision for the future",
    text: [
      "Dr. Heena Patel brings many years of clinical experience from practising in urban and rural communities across British Columbia and Alberta.",
      "Her vision for Smile Hive Dental Beeton is to build upon the practice's established foundation while thoughtfully embracing advancements in modern dentistry.",
      "Her approach emphasizes prevention, patient education, compassionate care and open communication.",
      "As a mother of two daughters who has made this community her home, she looks forward to building lasting relationships with local families, both within and beyond the dental practice.",
    ],
  },
  {
    title: "Why Smile Hive?",
    text: [
      "Our name is inspired by Beeton's rich beekeeping heritage.",
      "A hive represents collaboration, connection, dedication and belonging. It reflects the importance of individuals working together to create something meaningful.",
      "At Smile Hive Dental Beeton, we embrace these values through the relationships we build with our patients, the teamwork within our practice and our connection to the community.",
      "Our name celebrates where we come from and reflects where we hope to go.",
    ],
  },
  {
    title: "Growing together with our community",
    text: [
      "We are proud to welcome patients from Beeton, Alliston, Tottenham, Cookstown, Bond Head, Bradford, Schomberg, Loretto, Everett, Hockley, Colgan, Rosemont and the many smaller communities throughout New Tecumseth and surrounding areas.",
      "As our practice begins this new chapter, our commitment remains centred around you, your family and your oral health.",
    ],
  },
];

export default function OurStory() {
  return (
    <>
      <PageHero
        eyebrow="Honouring our roots. Looking forward together."
        title="A legacy of trust. A future of possibilities."
        back={{ href: "/about/our-dentists", label: "Meet our dentists" }}
      />

      <section className="container-site py-16 md:py-24">
        <Prose
          className="max-w-3xl [&_p:first-child]:font-display [&_p:first-child]:text-2xl [&_p:first-child]:leading-snug [&_p:first-child]:font-semibold"
          paragraphs={[
            "Every dental practice has a story. Ours is built upon years of meaningful relationships, compassionate care and a genuine connection to the community of Beeton.",
            "For many years, Dr. Ian Lo's dental practice has been a familiar part of the community, caring for individuals and families through different stages of their lives.",
            "Today, that story continues as Smile Hive Dental Beeton under the ownership of Dr. Heena Patel.",
          ]}
        />

        <ol className="mt-16 grid gap-x-14 gap-y-12 md:grid-cols-2">
          {chapters.map((c, i) => (
            <li key={c.title} className="border-t-2 border-hive pt-6">
              <Eyebrow>Chapter {i + 1}</Eyebrow>
              <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold">{c.title}</h2>
              <Prose paragraphs={c.text} className="mt-4 text-muted-foreground" />
            </li>
          ))}
        </ol>

        <div className="mt-16 rounded-xl bg-hive p-8 text-white md:p-12">
          <p className="max-w-3xl font-display text-[clamp(1.6rem,3vw,2.25rem)] leading-tight font-semibold">
            Honouring our past. Embracing the future. Caring for generations.
          </p>
          <BookButton variant="accent" className="mt-8" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
