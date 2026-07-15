import type { Metadata } from "next";
import { Waves } from "lucide-react";

import { ArtPanel } from "@/components/art-panel";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { site, walkingAmenities } from "@/data/site";

export const metadata: Metadata = {
  title: "Dove siamo",
  description:
    "Via Giardini 37, Bari Sardo: market, farmacia, panificio e altri servizi a portata di piedi. Il mare di Torre di Bari è a 4 km.",
};

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  `${site.address.street}, ${site.address.town}, ${site.address.province}, Italia`
)}&output=embed`;

export default function DoveSiamoPage() {
  return (
    <>
      <section className="relative flex h-[46vh] min-h-[360px] items-end overflow-hidden">
        <ArtPanel variant="coast" className="absolute inset-0 h-full w-full">
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
        </ArtPanel>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-limestone/80">
            Dove siamo
          </p>
          <h1 className="max-w-2xl font-serif text-4xl leading-tight text-limestone sm:text-5xl">
            Via Giardini 37, Bari Sardo
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Mappa: Via Giardini 37, Bari Sardo"
                src={mapSrc}
                width="100%"
                height="460"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-6 flex items-center gap-4 rounded-xl bg-card px-6 py-5">
              <Waves className="h-8 w-8 shrink-0 text-lemon-leaf" />
              <div>
                <p className="font-mono text-2xl text-ink">
                  {site.distanceToSea.km} km
                </p>
                <p className="text-sm text-ink/70">
                  fino alla spiaggia di {site.distanceToSea.beach}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              kicker="A piedi da Via Giardini"
              title="Tutto il necessario, senza prendere la macchina"
              subtitle="Market, farmacia, forno e gli altri servizi del paese si raggiungono a piedi in pochi minuti."
            />

            <ul className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card">
              {walkingAmenities.map((item, i) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between px-6 py-4"
                >
                  <span className="flex items-center gap-4">
                    <span className="font-mono text-xs text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-ink">{item.label}</span>
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.15em] text-terracotta">
                    a piedi
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
