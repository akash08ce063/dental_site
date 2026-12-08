import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, MapPin, Phone } from "lucide-react";

import { bookHref, fullAddress, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Hours } from "@/components/site/hours";

/* Small uppercase label that sits above a heading. */
export function Eyebrow({
  children,
  light = false,
  className,
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mb-4 flex items-center gap-2.5 text-sm font-semibold tracking-[0.12em] uppercase",
        light ? "text-honey" : "text-honey-deep",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("hex w-2.5 shrink-0", light ? "bg-honey" : "bg-honey-deep")}
        style={{ aspectRatio: "1 / 1.1547" }}
      />
      {children}
    </p>
  );
}

/* Title block used at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  lead,
  back,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  back?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-pollen">
      <div
        aria-hidden
        className="hex absolute -top-16 -right-10 hidden w-64 bg-honey/50 md:block"
        style={{ aspectRatio: "1 / 1.1547" }}
      />
      <div
        aria-hidden
        className="hex absolute top-28 right-40 hidden w-28 bg-white/70 md:block"
        style={{ aspectRatio: "1 / 1.1547" }}
      />
      <div className="container-site relative py-16 md:py-24">
        {back && (
          <Link
            href={back.href}
            className="mb-6 inline-flex items-center gap-1 text-sm font-semibold hover:underline"
          >
            <ChevronLeft aria-hidden className="size-4" />
            {back.label}
          </Link>
        )}
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="max-w-3xl text-[clamp(2.4rem,6vw,4.25rem)] font-bold">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-xl text-hive/85">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  light = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className="text-[clamp(2rem,4.2vw,3rem)] font-bold">{title}</h2>
      {lead && (
        <p className={cn("mt-4 text-lg", light ? "text-white/85" : "text-muted-foreground")}>
          {lead}
        </p>
      )}
    </div>
  );
}

/* Paragraphs of body copy at a comfortable reading width. */
export function Prose({
  paragraphs,
  className,
}: {
  paragraphs: readonly string[];
  className?: string;
}) {
  return (
    <div className={cn("max-w-[62ch] space-y-4 text-lg", className)}>
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

/* Text link with a trailing arrow, used for "Learn more →" style links. */
export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 font-semibold underline decoration-honey decoration-2 underline-offset-4 hover:decoration-hive",
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

/* Primary "Book an Appointment ↗" button. */
export function BookButton({
  label = "Book an Appointment",
  variant = "default",
  size = "lg",
  className,
}: {
  label?: string;
  variant?: "default" | "accent";
  size?: "default" | "lg";
  className?: string;
}) {
  return (
    <Button asChild size={size} variant={variant} className={className}>
      <Link href={bookHref}>
        {label} <ArrowUpRight aria-hidden />
      </Link>
    </Button>
  );
}

/* Closing call to action, shown above the footer on most pages. */
export function CtaBand({
  eyebrow,
  title = "We look forward to meeting you.",
  lead = "New and existing patients are always welcome.",
  children,
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-honey">
      <div className="container-site flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center md:py-16">
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold tracking-[0.12em] text-hive/80 uppercase">
              {eyebrow}
            </p>
          )}
          <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] font-bold">{title}</h2>
          {lead && <p className="mt-2 text-lg text-hive/85">{lead}</p>}
          {children}
        </div>
        <div className="flex flex-wrap gap-3">
          <BookButton />
          <Button asChild size="lg" variant="outline">
            <a href={site.phoneHref}>
              <Phone aria-hidden /> Call {site.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function directionsUrl() {
  return (
    site.mapLinkUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${fullAddress()}`)}`
  );
}

/* Address, hours and map. The map appears once mapEmbedUrl is set. */
export function LocationBlock({
  eyebrow,
  heading = "Come visit us",
  lead,
  showHours = true,
  children,
}: {
  eyebrow?: string;
  heading?: string;
  lead?: string;
  showHours?: boolean;
  children?: React.ReactNode;
}) {
  const a = site.address;

  return (
    <div className="grid overflow-hidden rounded-xl border border-border lg:grid-cols-2">
      <div className="p-8 md:p-12">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="text-[clamp(2rem,4.2vw,3rem)] font-bold">{heading}</h2>
        {lead && <p className="mt-3 text-lg text-muted-foreground">{lead}</p>}
        <address className="mt-6 space-y-1 text-lg not-italic">
          <p className="font-display font-semibold">{site.name}</p>
          <p className="text-[0.95rem] text-muted-foreground">{site.formerly}</p>
          <p className="pt-2">{a.building}</p>
          <p>{a.street}</p>
          <p>
            {a.city}, {a.region} {a.postalCode}
          </p>
          <p>{a.countryName}</p>
          <p className="pt-3">
            Phone:{" "}
            <a href={site.phoneHref} className="font-semibold underline decoration-honey decoration-2 underline-offset-4">
              {site.phone}
            </a>
          </p>
          <p>
            Email:{" "}
            <a href={`mailto:${site.email}`} className="underline decoration-honey decoration-2 underline-offset-4">
              {site.email}
            </a>
          </p>
        </address>
        {children}
        {showHours && (
          <>
            <h3 className="mt-8 mb-3 text-xl font-semibold">Hours</h3>
            <Hours className="max-w-xs" />
          </>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="accent">
            <a href={directionsUrl()} target="_blank" rel="noreferrer">
              <MapPin aria-hidden /> Get directions
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">
              Contact us <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </div>

      {site.mapEmbedUrl ? (
        <iframe
          src={site.mapEmbedUrl}
          title={`Map showing ${site.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="min-h-80 w-full border-0 lg:min-h-full"
        />
      ) : (
        <div className="relative grid min-h-80 place-items-center overflow-hidden bg-foam">
          <div aria-hidden className="absolute inset-0 opacity-60 [background-image:radial-gradient(var(--border)_1.5px,transparent_1.5px)] [background-size:22px_22px]" />
          <div className="relative flex flex-col items-center gap-3 px-6 text-center">
            <div className="hex grid w-20 place-items-center bg-honey" style={{ aspectRatio: "1 / 1.1547" }}>
              <MapPin aria-hidden className="size-8" />
            </div>
            <p className="font-display text-xl font-semibold">{site.name}</p>
            <p className="max-w-xs text-muted-foreground">{fullAddress()}</p>
          </div>
        </div>
      )}
    </div>
  );
}
