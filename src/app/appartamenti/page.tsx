import type { Metadata } from "next";
import Link from "next/link";
import { Users } from "lucide-react";

import { ArtPanel } from "@/components/art-panel";
import { Reveal } from "@/components/reveal";
import { AmenityIcon } from "@/components/amenity-icon";
import { Button } from "@/components/ui/button";
import { apartments, sharedAmenities, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Gli appartamenti",
  description:
    "Primo piano con balcone o piano terra con cortile, barbecue e albero di limoni: due appartamenti indipendenti a Bari Sardo.",
};

export default function ApartmentsPage() {
  return (
    <>
      <section className="relative flex h-[46vh] min-h-[360px] items-end overflow-hidden">
        <ArtPanel variant="roofline" className="absolute inset-0 h-full w-full">
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
        </ArtPanel>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-limestone/80">
            Gli appartamenti
          </p>
          <h1 className="max-w-2xl font-serif text-4xl leading-tight text-limestone sm:text-5xl">
            Due case indipendenti, stesso indirizzo
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="grid gap-10 md:grid-cols-2">
          {apartments.map((apt, i) => (
            <Reveal key={apt.slug} delay={i * 0.1}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
                <ArtPanel variant={apt.artVariant} className="h-72 w-full" />
                <div className="flex flex-1 flex-col p-8">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
                    {apt.floor}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-ink">
                    {apt.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {apt.tagline}
                  </p>

                  <ul className="mt-5 space-y-1.5">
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

                  <div className="mt-auto pt-8">
                    <Button asChild variant="terracotta">
                      <Link href={`/appartamenti/${apt.slug}`}>
                        Scopri l&apos;appartamento
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-terracotta">
              In entrambi gli appartamenti
            </p>
            <h2 className="mt-3 max-w-xl font-serif text-3xl text-ink sm:text-4xl">
              Tutto ciò che serve, ad uso esclusivo
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
              {sharedAmenities.map((amenity) => (
                <li
                  key={amenity.label}
                  className="flex items-start gap-3 text-sm text-ink/80"
                >
                  <AmenityIcon
                    icon={amenity.icon}
                    className="mt-0.5 h-5 w-5 shrink-0 text-lemon-leaf"
                  />
                  {amenity.label}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 flex items-center gap-3 text-sm text-ink/70">
              <Users className="h-5 w-5 text-terracotta" />
              Ogni appartamento ha una camera matrimoniale; culla e letto
              aggiuntivo disponibili su richiesta.
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-28">
        <Reveal>
          <h2 className="font-serif text-3xl text-ink sm:text-4xl">
            Verificate la disponibilità
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-ink/70">
            Compilate la richiesta e vi risponderemo direttamente noi,
            Valentina e Luca.
          </p>
          <Button asChild variant="terracotta" size="lg" className="mt-8">
            <a
              href={site.contacts.googleForm}
              target="_blank"
              rel="noopener noreferrer"
            >
              Richiedi disponibilità
            </a>
          </Button>
        </Reveal>
      </section>
    </>
  );
}
