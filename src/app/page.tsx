import Link from "next/link";
import { ChevronDown, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { ArtPanel } from "@/components/art-panel";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  apartments,
  nearbyPlaces,
  reviews,
  site,
  walkingAmenities,
} from "@/data/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden">
        <ArtPanel variant="courtyard" className="absolute inset-0 h-full w-full">
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-ink/10" />
        </ArtPanel>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 pt-32">
          <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-limestone/80">
            <MapPin className="h-3.5 w-3.5" />
            Bari Sardo &middot; Ogliastra &middot; Sardegna
          </p>
          <h1 className="max-w-3xl font-serif text-4xl leading-[1.1] text-limestone text-balance sm:text-5xl md:text-6xl">
            Le chiavi di casa, il limone in cortile, il panificio a due minuti.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-limestone/85 sm:text-lg">
            Due appartamenti indipendenti a Bari Sardo, gestiti direttamente
            da Valentina e Luca. Il mare di Torre di Bari è a 4 km; il resto —
            forno, farmacia, pescheria — si raggiunge a piedi.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button asChild variant="terracotta" size="lg">
              <Link href="/appartamenti">Scopri gli appartamenti</Link>
            </Button>
            <WhatsAppCta variant="outlineLight" />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">
          <ChevronDown className="h-6 w-6 animate-bounce text-limestone/80" />
        </div>
      </section>

      {/* Intro strip */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center sm:py-32">
        <Reveal>
          <p className="font-serif text-2xl leading-relaxed text-ink text-balance sm:text-3xl">
            Non un residence, non un&apos;agenzia: una casa di famiglia
            divisa in due appartamenti indipendenti, in un paese
            dell&apos;Ogliastra dove i vicini salutano e i negozi si
            raggiungono a piedi.
          </p>
        </Reveal>
      </section>

      {/* Apartments teaser */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <Reveal>
          <SectionHeading
            kicker="Gli appartamenti"
            title="Due case, due modi di vivere Bari Sardo"
            subtitle="Stesso indirizzo, esperienze diverse: il balcone sopra al paese o il cortile con il barbecue e il limone."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {apartments.map((apt, i) => (
            <Reveal key={apt.slug} delay={i * 0.1}>
              <Link
                href={`/appartamenti/${apt.slug}`}
                className="group block overflow-hidden rounded-2xl border border-border bg-card"
              >
                <ArtPanel
                  variant={i === 0 ? "balcony" : "lemon"}
                  className="h-64 w-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="p-7">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
                    {apt.floor}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-ink">
                    {apt.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {apt.tagline}
                  </p>
                  <span className="mt-5 inline-block text-sm font-medium text-terracotta group-hover:underline">
                    Scopri l&apos;appartamento &rarr;
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Location teaser */}
      <section className="bg-card">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:py-32 md:grid-cols-2 md:items-center">
          <Reveal>
            <SectionHeading
              kicker="Dove siamo"
              title="Tutto a portata di piedi, il mare a 4 km"
              subtitle="Via Giardini 37 è nel cuore di Bari Sardo: la spesa, il caffè e la cena si raggiungono senza prendere la macchina."
            />
            <Link
              href="/dove-siamo"
              className="mt-6 inline-block text-sm font-medium text-terracotta hover:underline"
            >
              Vedi la mappa e tutte le distanze &rarr;
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 rounded-2xl border border-border bg-limestone p-6 font-mono text-sm">
              {walkingAmenities.slice(0, 8).map((item) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between border-b border-border/70 pb-2"
                >
                  <span className="text-ink/80">{item.label}</span>
                  <span className="text-muted">a piedi</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Dintorni teaser */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal>
          <SectionHeading
            kicker="Dintorni"
            title="Una base comoda per la costa dell'Ogliastra"
            subtitle="Da Bari Sardo si raggiungono spiagge e paesi diversi ogni giorno, senza rifare le valigie."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {nearbyPlaces.slice(0, 2).map((place, i) => (
            <Reveal key={place.name} delay={i * 0.1}>
              <div className="rounded-2xl border border-border bg-card p-7">
                <h3 className="font-serif text-xl text-ink">{place.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  {place.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <Link
            href="/dintorni"
            className="mt-8 inline-block text-sm font-medium text-terracotta hover:underline"
          >
            Scopri tutti i dintorni &rarr;
          </Link>
        </Reveal>
      </section>

      {/* Reviews teaser */}
      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <Reveal>
            <SectionHeading
              kicker="Recensioni"
              title="Quello che raccontano gli ospiti"
              align="center"
              className="mx-auto text-limestone [&_h2]:text-limestone [&_p]:text-limestone/70"
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reviews.slice(0, 3).map((review, i) => (
              <Reveal key={review.quote} delay={i * 0.1}>
                <blockquote className="h-full rounded-2xl border border-limestone/15 p-7">
                  <p className="font-serif text-lg leading-relaxed text-limestone/90 text-balance">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <footer className="mt-4 font-mono text-xs uppercase tracking-[0.15em] text-limestone/50">
                    {review.attribution}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center sm:py-32">
        <Reveal>
          <SectionHeading
            title="Scriveteci, rispondiamo noi — Valentina e Luca"
            subtitle="Nessun call center, nessuna agenzia: chiedeteci disponibilità e consigli direttamente su WhatsApp."
            align="center"
          />
          <div className="mt-8 flex justify-center">
            <WhatsAppCta />
          </div>
          <p className="mt-6 text-sm text-muted">
            oppure scrivete a{" "}
            <a
              href={`mailto:${site.contacts.email}`}
              className="text-terracotta hover:underline"
            >
              {site.contacts.email}
            </a>
          </p>
        </Reveal>
      </section>
    </>
  );
}
