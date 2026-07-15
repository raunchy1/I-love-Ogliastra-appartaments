import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";

import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppWidget } from "@/components/layout/whatsapp-widget";
import { site } from "@/data/site";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = "https://iloveogliastraapartments.it";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "I Love Ogliastra Apartments — Bari Sardo, Sardegna",
    template: "%s — I Love Ogliastra Apartments",
  },
  description:
    "Due appartamenti indipendenti a Bari Sardo, a 4 km dal mare di Torre di Bari. Cortile con limone e barbecue, o balcone sul paese. Ospitati da Valentina e Luca.",
  keywords: [
    "appartamenti Bari Sardo",
    "vacanze Ogliastra",
    "affitti brevi Sardegna",
    "Torre di Bari",
    "appartamento con cortile Sardegna",
  ],
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: siteUrl,
    siteName: "I Love Ogliastra Apartments",
    title: "I Love Ogliastra Apartments — Bari Sardo, Sardegna",
    description:
      "Due appartamenti indipendenti a Bari Sardo, a 4 km dal mare di Torre di Bari. Cortile con limone e barbecue, o balcone sul paese.",
  },
  twitter: {
    card: "summary_large_image",
    title: "I Love Ogliastra Apartments — Bari Sardo, Sardegna",
    description:
      "Due appartamenti indipendenti a Bari Sardo, a 4 km dal mare di Torre di Bari. Ospitati direttamente da Valentina e Luca.",
  },
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: site.name,
  description:
    "Due appartamenti indipendenti per vacanze a Bari Sardo, Ogliastra, a 4 km dalla spiaggia di Torre di Bari.",
  identifier: site.cin,
  url: siteUrl,
  email: site.contacts.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.town,
    addressRegion: "Sardegna",
    addressCountry: "IT",
  },
  sameAs: [site.contacts.facebook],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Apartment",
        name: "Primo piano con balcone",
        numberOfRooms: 1,
        petsAllowed: false,
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Apartment",
        name: "Piano terra con cortile e barbecue",
        numberOfRooms: 1,
        petsAllowed: false,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-limestone text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
