"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

import { site, whatsappHref } from "@/data/site";

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  const contacts = [
    { key: "valentina", ...site.hosts.valentina },
    { key: "luca", ...site.hosts.luca },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-end gap-2"
          >
            {contacts.map((contact) => (
              <a
                key={contact.key}
                href={whatsappHref(contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-full bg-limestone border border-border pl-4 pr-2 py-2 shadow-lg hover:border-lemon-leaf transition-colors"
              >
                <span className="text-sm font-medium text-ink whitespace-nowrap">
                  Scrivi a {contact.name}
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lemon-leaf text-limestone">
                  <MessageCircle className="h-4 w-4" />
                </span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Chiudi il menu WhatsApp" : "Contattaci su WhatsApp"}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-lemon-leaf text-limestone shadow-xl hover:bg-lemon-leaf-dark transition-colors"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close" : "open"}
            initial={{ opacity: 0, rotate: -45 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 45 }}
            transition={{ duration: 0.15 }}
          >
            {open ? (
              <X className="h-6 w-6" />
            ) : (
              <MessageCircle className="h-6 w-6" />
            )}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
