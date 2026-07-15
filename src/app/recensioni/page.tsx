import type { Metadata } from "next";

import { ArtPanel } from "@/components/art-panel";
import { Reveal } from "@/components/reveal";
import { reviews, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Recensioni",
  description:
    "Cosa raccontano gli ospiti di I Love Ogliastra Apartments: posizione centrale, pulizia, cortile con barbecue e limone, ospitalità diretta.",
};

export default function RecensioniPage() {
  return (
    <>
      <section className="relative flex h-[40vh] min-h-[320px] items-end overflow-hidden">
        <ArtPanel variant="lemon" className="absolute inset-0 h-full w-full">
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
        </ArtPanel>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-limestone/80">
            Recensioni
          </p>
          <h1 className="max-w-2xl font-serif text-4xl leading-tight text-limestone sm:text-5xl">
            Quello che raccontano gli ospiti
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((review, i) => (
            <Reveal key={review.quote} delay={(i % 2) * 0.1}>
              <blockquote className="h-full rounded-2xl border border-border bg-card p-7">
                <p className="font-serif text-xl leading-relaxed text-ink text-balance">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <footer className="mt-5 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                  {review.attribution}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-14 text-center text-sm text-ink/60">
            Altre impressioni e foto degli ospiti sono su{" "}
            <a
              href={site.contacts.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-terracotta hover:underline"
            >
              Facebook
            </a>
            .
          </p>
        </Reveal>
      </section>
    </>
  );
}
