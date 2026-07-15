import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";

import { ArtPanel } from "@/components/art-panel";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { site, whatsappHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Chi siamo",
  description:
    "Valentina e Luca, i due host di I Love Ogliastra Apartments a Bari Sardo: contatto diretto, nessuna agenzia intermediaria.",
};

export default function ChiSiamoPage() {
  return (
    <>
      <section className="relative flex h-[46vh] min-h-[360px] items-end overflow-hidden">
        <ArtPanel variant="paving" className="absolute inset-0 h-full w-full">
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
        </ArtPanel>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-limestone/80">
            Chi siamo
          </p>
          <h1 className="max-w-2xl font-serif text-4xl leading-tight text-limestone sm:text-5xl">
            Valentina e Luca
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <Reveal>
          <p className="font-serif text-2xl leading-relaxed text-ink text-balance sm:text-3xl">
            Dietro I Love Ogliastra Apartments non c&apos;è
            un&apos;agenzia, ma due persone che vivono vicino a Via
            Giardini e gestiscono direttamente la casa.
          </p>
          <p className="mt-6 text-base leading-relaxed text-ink/70">
            Sono loro a rispondere quando scrivete, loro a lasciare le
            chiavi, loro a sapere qual è il pane migliore in paese
            questa settimana. Nessun call center, nessun passaggio di
            mano: chi risponde su WhatsApp è chi conosce davvero la
            casa.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <div className="grid gap-8 md:grid-cols-2">
          <Reveal>
            <div className="rounded-2xl border border-border bg-card p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
                Host
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ink">Valentina</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/70">
                Segue le richieste di disponibilità e l&apos;accoglienza
                degli ospiti. È il primo punto di contatto per chi scrive
                per organizzare il soggiorno.
              </p>
              <Button asChild variant="whatsapp" className="mt-6">
                <a
                  href={whatsappHref(site.hosts.valentina.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Scrivi a Valentina
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-card p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
                Host
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ink">Luca</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/70">
                Si occupa della casa e di tutto ciò che serve durante il
                soggiorno — dalla manutenzione ai consigli su cosa
                vedere lungo la costa dell&apos;Ogliastra.
              </p>
              <Button asChild variant="whatsapp" className="mt-6">
                <a
                  href={whatsappHref(site.hosts.luca.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Scrivi a Luca
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
          <Reveal>
            <SectionHeading
              kicker="Come lavoriamo"
              title="Vicini di casa, non un residence"
              subtitle="Gli ospiti raccontano spesso lo stesso dettaglio: anche i vicini di Via Giardini danno una mano con consigli e indicazioni. È il tipo di accoglienza che si trova in un paese, non in una struttura anonima."
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
