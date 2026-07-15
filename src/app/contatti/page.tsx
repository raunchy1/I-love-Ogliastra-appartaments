import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, ShieldCheck } from "lucide-react";

import { ArtPanel } from "@/components/art-panel";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { site, whatsappHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Contatti",
  description:
    "Scrivi a Valentina o Luca su WhatsApp, invia una email o compila il modulo per verificare la disponibilità degli appartamenti a Bari Sardo.",
};

const formEmbedSrc = `${site.contacts.googleForm}?embedded=true`;

export default function ContattiPage() {
  return (
    <>
      <section className="relative flex h-[40vh] min-h-[320px] items-end overflow-hidden">
        <ArtPanel variant="balcony" className="absolute inset-0 h-full w-full">
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
        </ArtPanel>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-limestone/80">
            Contatti
          </p>
          <h1 className="max-w-2xl font-serif text-4xl leading-tight text-limestone sm:text-5xl">
            Scriveteci, rispondiamo noi
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="grid gap-8 md:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
                  Host
                </p>
                <h2 className="mt-2 font-serif text-2xl text-ink">Valentina</h2>
                <p className="mt-2 text-sm text-ink/70">
                  {site.hosts.valentina.whatsappNumber}
                </p>
              </div>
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
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
                  Host
                </p>
                <h2 className="mt-2 font-serif text-2xl text-ink">Luca</h2>
                <p className="mt-2 text-sm text-ink/70">
                  {site.hosts.luca.whatsappNumber}
                </p>
              </div>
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
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-terracotta">
                Richiesta disponibilità
              </p>
              <h2 className="mt-3 font-serif text-3xl text-ink sm:text-4xl">
                Compila il modulo
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70">
                Lo stesso modulo che usiamo per organizzare le richieste:
                indicateci le date e vi confermiamo la disponibilità.
              </p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-limestone">
                <iframe
                  title="Modulo richiesta disponibilità"
                  src={formEmbedSrc}
                  width="100%"
                  height="640"
                  style={{ border: 0 }}
                  loading="lazy"
                >
                  Caricamento del modulo…
                </iframe>
              </div>
              <a
                href={site.contacts.googleForm}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm text-terracotta hover:underline"
              >
                Apri il modulo in una nuova scheda &rarr;
              </a>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-terracotta">
                Scrivici una email
              </p>
              <h2 className="mt-3 font-serif text-3xl text-ink sm:text-4xl">
                Oppure via email
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70">
                Compila il modulo qui sotto: si aprirà il tuo programma
                di posta con il messaggio già pronto per{" "}
                <a
                  href={`mailto:${site.contacts.email}`}
                  className="text-terracotta hover:underline"
                >
                  {site.contacts.email}
                </a>
                .
              </p>
              <div className="mt-6 rounded-2xl border border-border bg-limestone p-7">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
        <Reveal>
          <div className="rounded-2xl border border-border bg-card p-8 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-terracotta" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">
                    Indirizzo
                  </p>
                  <p className="mt-1 text-ink">{site.address.full}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-terracotta" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${site.contacts.email}`}
                    className="mt-1 block text-ink hover:text-terracotta"
                  >
                    {site.contacts.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-start gap-3 border-t border-border pt-6">
              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-terracotta" />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Codice Identificativo Nazionale (CIN)
                </p>
                <p className="mt-1 font-mono text-lg tracking-wide text-ink">
                  {site.cin}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
