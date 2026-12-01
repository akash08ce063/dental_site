import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/instrument-sans";
import "./globals.css";

import { site } from "@/lib/site";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { DentistJsonLd } from "@/components/site/json-ld";
import { Announcement } from "@/components/site/announcement";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Family Dentist in Beeton & New Tecumseth | Smile Hive Dental Beeton",
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    locale: "en_CA",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#10363a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-honey px-5 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to main content
        </a>
        <Announcement />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <DentistJsonLd />
      </body>
    </html>
  );
}
