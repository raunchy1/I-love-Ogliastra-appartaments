# I Love Ogliastra Apartments

Sito ufficiale di I Love Ogliastra Apartments — due appartamenti indipendenti
a Bari Sardo (OG), Sardegna, a 4 km dalla spiaggia di Torre di Bari.

Costruito con Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer
Motion e componenti in stile shadcn/ui.

## Sviluppo

```bash
npm install
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000).

## Build di produzione

```bash
npm run build
npm run start
```

## Struttura

- `src/app` — pagine (App Router): Home, Chi siamo, Gli appartamenti
  (listing + pagina dinamica per unità), Dove siamo, Dintorni, Recensioni,
  Contatti.
- `src/components` — componenti UI (`ui/`), layout (header, footer, widget
  WhatsApp) e sezioni riutilizzabili.
- `src/data/site.ts` — tutti i contenuti reali del sito (indirizzo, CIN,
  contatti host, appartamenti, servizi a piedi, recensioni) in un unico
  punto: modifica qui per aggiornare i testi in tutto il sito.

## Fotografia

Il sito usa attualmente un sistema di pannelli grafici (gradienti caldi +
motivi a linea ispirati al limone, al balcone, alla costa) al posto di
fotografie reali, non essendo disponibili scatti autentici della struttura
al momento della creazione. Per completare il restyling, sostituire i
componenti `ArtPanel` con fotografie reali (cortile, limone, balcone,
camere) tramite `next/image`.

## Note tecniche

- CIN (Codice Identificativo Nazionale): visibile in footer e nella pagina
  Contatti, incluso nei dati strutturati JSON-LD.
- Il modulo di richiesta disponibilità è il Google Form esistente,
  incorporato nella pagina Contatti; la pagina include anche un piccolo
  form email (React Hook Form + Zod) come alternativa via `mailto:`.
- Mappa e modulo Google sono incorporati via iframe: in ambienti con
  restrizioni di rete verso i domini Google potrebbero non caricarsi in
  anteprima, ma funzionano normalmente in produzione.
