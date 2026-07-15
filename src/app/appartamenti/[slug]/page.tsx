import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Users } from "lucide-react";

import { ArtPanel } from "@/components/art-panel";
import { Reveal } from "@/components/reveal";
import { AmenityIcon } from "@/components/amenity-icon";
import { Button } from "@/components/ui/button";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { apartments, sharedAmenities, site } from "@/data/site";

export function generateStaticParams() {
  return apartments.map((apt) => ({ slug: apt.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const apt = apartments.find((a) => a.slug === slug);
  if (!apt) return {};
  return {
    title: apt.name,
    description: apt.tagline,
  };
}

export default async function ApartmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const apt = apartments.find((a) => a.slug === slug);
  if (!apt) notFound();

  const other = apartments.find((a) => a.slug !== slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Apartment",
    name: apt.name,
    description: apt.tagline,
    identifier: site.cin,
    numberOfRooms: 1,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.town,
      addressRegion: "Sardegna",
      addressCountry: "IT",
    },
    amenityFeature: sharedAmenities.map((a) => ({
      "@type": "LocationFeatureSpecification",
      name: a.label,
      value: true,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative flex h-[56vh] min-h-[420px] items-end overflow-hidden">
        <ArtPanel variant={apt.artVariant} className="absolute inset-0 h-full w-full">
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />
        </ArtPanel>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14">
          <Link
            href="/appartamenti"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-limestone/80 hover:text-limestone"
          >
            <ArrowLeft className="h-4 w-4" />
            Tutti gli appartamenti
          </Link>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-limestone/80">
            {apt.floor}
          </p>
          <h1 className="max-w-2xl font-serif text-4xl leading-tight text-limestone sm:text-5xl">
            {apt.name}
          </h1>
          <p className="mt-4 max-w-lg text-limestone/85">{apt.tagline}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Reveal>
            <div className="space-y-5">
              {apt.description.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-ink/80"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 rounded-2xl border border-border bg-card p-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
                Cosa rende speciale questo appartamento
              </p>
              <ul className="mt-4 space-y-2.5">
                {apt.distinctFeatures.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-ink/80"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-terracotta" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
                Dotazioni incluse
              </p>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                {sharedAmenities.map((amenity) => (
                  <li
                    key={amenity.label}
                    className="flex items-start gap-2.5 text-sm text-ink/80"
                  >
                    <AmenityIcon
                      icon={amenity.icon}
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-lemon-leaf"
                    />
                    {amenity.label}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 flex items-center gap-3 rounded-xl bg-card px-5 py-4 text-sm text-ink/70">
              <Users className="h-5 w-5 shrink-0 text-terracotta" />
              Camera matrimoniale — culla e letto aggiuntivo disponibili su
              richiesta.
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <aside className="sticky top-28 rounded-2xl border border-border bg-card p-8">
            <p className="font-serif text-2xl text-ink">Richiedi disponibilità</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Scrivete direttamente a Valentina o Luca, oppure compilate
              il modulo per una richiesta dettagliata.
            </p>
            <div className="mt-6">
              <WhatsAppCta className="sm:flex-col" />
            </div>
            <Button asChild variant="outline" className="mt-4 w-full">
              <a
                href={site.contacts.googleForm}
                target="_blank"
                rel="noopener noreferrer"
              >
                Modulo di richiesta
              </a>
            </Button>

            {other && (
              <div className="mt-8 border-t border-border pt-6">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  L&apos;altro appartamento
                </p>
                <Link
                  href={`/appartamenti/${other.slug}`}
                  className="mt-2 block font-serif text-lg text-ink hover:text-terracotta"
                >
                  {other.name} &rarr;
                </Link>
              </div>
            )}
          </aside>
        </Reveal>
      </section>
    </>
  );
}
