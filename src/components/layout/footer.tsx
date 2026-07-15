import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

import { site } from "@/data/site";
import { navLinks } from "@/components/layout/nav-links";
import { FacebookIcon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-serif text-xl text-ink">I Love Ogliastra Apartments</p>
            <p className="mt-3 flex items-start gap-2 text-sm text-ink/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
              {site.address.full}
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-ink/70">
              <Mail className="h-4 w-4 shrink-0 text-terracotta" />
              <a
                href={`mailto:${site.contacts.email}`}
                className="hover:text-terracotta transition-colors"
              >
                {site.contacts.email}
              </a>
            </p>
            <a
              href={site.contacts.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm text-ink/70 hover:text-terracotta transition-colors"
            >
              <FacebookIcon className="h-4 w-4 shrink-0 text-terracotta" />
              Seguici su Facebook
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Il sito
            </p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink/70 hover:text-terracotta transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Informazioni legali
            </p>
            <p className="mt-4 text-sm text-ink/70">
              Codice Identificativo Nazionale (CIN)
            </p>
            <p className="mt-1 font-mono text-sm tracking-wide text-ink">
              {site.cin}
            </p>
            <p className="mt-4 text-sm text-ink/70 leading-relaxed">
              Struttura ricettiva extralberghiera, gestita direttamente
              da Valentina e Luca — nessuna agenzia intermediaria.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} I Love Ogliastra Apartments —
            Bari Sardo, Ogliastra
          </p>
          <p className="font-mono">CIN {site.cin}</p>
        </div>
      </div>
    </footer>
  );
}
