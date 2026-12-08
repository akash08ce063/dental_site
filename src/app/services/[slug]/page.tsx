import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, TriangleAlert } from "lucide-react";

import { site } from "@/lib/site";
import { getService, serviceClosing, services } from "@/lib/services";
import { Button } from "@/components/ui/button";
import { HexIcon } from "@/components/site/hex";
import { BookButton, PageHero, Prose } from "@/components/site/sections";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: { absolute: service.seoTitle },
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);
  const emergency = service.slug === "emergencies";

  return (
    <>
      <PageHero title={service.title} back={{ href: "/services", label: "All services" }} />

      <section className="container-site py-16 md:py-24">
        <Prose paragraphs={[service.summary, serviceClosing]} />
        <div className="mt-8 flex flex-wrap gap-3">
          <BookButton />
          <Button asChild size="lg" variant="outline">
            <a href={site.phoneHref}>
              <Phone aria-hidden /> Call {site.phone}
            </a>
          </Button>
        </div>
        {emergency && (
          <div className="mt-10 flex max-w-2xl gap-3 rounded-xl border-2 border-destructive/40 p-5 text-[0.95rem]">
            <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-destructive" />
            <p>
              Difficulty breathing or swallowing, rapidly spreading facial or neck swelling, or
              uncontrolled bleeding? Seek immediate emergency medical care.
            </p>
          </div>
        )}
      </section>

      <section className="bg-foam">
        <div className="container-site py-16">
          <h2 className="text-2xl font-bold">All services</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="flex items-center gap-3 rounded-full bg-white py-2 pr-5 pl-2 font-semibold hover:bg-hive hover:text-white"
                >
                  <HexIcon icon={s.icon} className="w-9 [&_svg]:size-4" />
                  <span>{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
