import Link from "next/link";

import { bookHref, site } from "@/lib/site";
import { services } from "@/lib/services";
import { Logo } from "@/components/site/logo";

const explore = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/about/our-story" },
  { label: "Our Dentists", href: "/about/our-dentists" },
  { label: "Our Team", href: "/about/our-team" },
  { label: "Dental Services", href: "/services" },
  { label: "New Patients", href: "/new-patients" },
];

const patientInfo = [
  { label: "Book a Visit", href: bookHref },
  { label: "Insurance & Payment", href: "/insurance" },
  { label: "Frequently Asked Questions", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
];

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 font-display text-lg font-semibold text-honey">{children}</h2>;
}

function FooterLinks({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="space-y-2 text-[0.95rem]">
      {links.map((l) => (
        <li key={l.label}>
          <Link href={l.href} className="text-white/85 hover:text-honey">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* Cached so the page can stay fully static; refreshes on its own. */
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  const socials = [
    { label: "Instagram", href: site.social.instagram },
    { label: "Facebook", href: site.social.facebook },
  ].filter((s) => s.href);
  const a = site.address;

  return (
    <footer className="bg-hive text-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs font-display text-lg font-semibold text-white">
            {site.tagline}
          </p>
          <p className="mt-3 max-w-xs text-white/80">
            A new chapter. The same trusted care. {site.formerly}.
          </p>
          <p className="mt-3 max-w-xs text-[0.95rem] text-white/70">
            Compassionate, personalized family dentistry for Beeton, Alliston, Tottenham, New
            Tecumseth and surrounding communities.
          </p>
          {socials.length > 0 && (
            <ul className="mt-5 flex gap-5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="underline underline-offset-4 hover:text-honey">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <FooterHeading>Explore Our Practice</FooterHeading>
          <FooterLinks links={explore} />
        </div>

        <div>
          <FooterHeading>Our Services</FooterHeading>
          <FooterLinks
            links={services.map((s) => ({ label: s.title, href: `/services/${s.slug}` }))}
          />
        </div>

        <div>
          <FooterHeading>Patient Information</FooterHeading>
          <FooterLinks links={patientInfo} />
        </div>

        <div>
          <FooterHeading>Get in Touch</FooterHeading>
          <address className="space-y-1 text-[0.95rem] not-italic">
            <p className="font-semibold">{site.name}</p>
            <p>{a.street}</p>
            <p>
              {a.city}, {a.region} {a.postalCode}
            </p>
            <p className="pt-2">
              Phone:{" "}
              <a href={site.phoneHref} className="font-semibold hover:text-honey">
                {site.phone}
              </a>
            </p>
            <p>
              Email:{" "}
              <a href={`mailto:${site.email}`} className="hover:text-honey">
                {site.email}
              </a>
            </p>
          </address>
          <p className="mt-5 font-display font-semibold text-honey">New Patients Always Welcome</p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-site flex flex-col gap-3 py-5 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> {site.name}. All rights reserved.
          </p>
          <p className="flex gap-3">
            <Link href="/privacy" className="hover:text-honey">
              Privacy Policy
            </Link>
            <span aria-hidden>|</span>
            <Link href="/accessibility" className="hover:text-honey">
              Accessibility
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
