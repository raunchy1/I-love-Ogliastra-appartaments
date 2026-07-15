import type { Metadata } from "next";

import { ArtPanel } from "@/components/art-panel";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { nearbyPlaces, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Dintorni",
  description:
    "Da Bari Sardo, base comoda per esplorare le spiagge e i paesi della costa dell'Ogliastra: Torre di Bari, Cala Luna, Tortolì, Ulassai.",
};

const variants = ["coast", "sage", "roofline", "paving"] as const;

export default function DintorniPage() {
  return (
    <>
      <section className="relative flex h-[46vh] min-h-[360px] items-end overflow-hidden">
        <ArtPanel variant="sage" className="absolute inset-0 h-full w-full">
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
        </ArtPanel>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-limestone/80">
            Dintorni
          </p>
          <h1 className="max-w-2xl font-serif text-4xl leading-tight text-limestone sm:text-5xl">
            Una base per esplorare l&apos;Ogliastra
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
        <Reveal>
          <p className="font-serif text-2xl leading-relaxed text-ink text-balance sm:text-3xl">
            Bari Sardo non è un villaggio sul mare: è un paese comodo da
            cui partire ogni giorno verso una spiaggia diversa,
            restando comunque a {site.distanceToSea.km} km dal litorale
            di {site.distanceToSea.beach}.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <div className="grid gap-8 sm:grid-cols-2">
          {nearbyPlaces.map((place, i) => (
            <Reveal key={place.name} delay={i * 0.1}>
              <article className="overflow-hidden rounded-2xl border border-border bg-card">
                <ArtPanel
                  variant={variants[i % variants.length]}
                  className="h-52 w-full"
                />
                <div className="p-7">
                  <h2 className="font-serif text-2xl text-ink">
                    {place.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {place.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
          <Reveal>
            <SectionHeading
              title="Da chiedere a Valentina e Luca"
              subtitle="Conoscono la costa e i tempi di percorrenza meglio di qualunque guida: chiedete consigli su misura per la giornata che avete in mente."
              align="center"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
