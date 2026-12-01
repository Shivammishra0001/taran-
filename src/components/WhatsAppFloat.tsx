"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { firm, whatsappGreeting, whatsappHref } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-64 rounded-2xl border border-line bg-white p-4 shadow-xl">
          <p className="text-sm font-semibold text-navy">Chat with us on WhatsApp</p>
          <ul className="mt-3 space-y-2">
            {firm.phones.map((p) => (
              <li key={p}>
                <a
                  href={whatsappHref(p, whatsappGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-line px-3 py-2.5 text-sm font-medium text-navy transition hover:border-[#25D366] hover:bg-green-50"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#1da851]" />
                  {p}
                  <span className="sr-only">(opens WhatsApp in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close WhatsApp options" : "Chat with us on WhatsApp"}
        onClick={() => setOpen((o) => !o)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
      >
        {open ? <X size={26} aria-hidden /> : <WhatsAppIcon className="h-7 w-7" />}
      </button>
    </div>
  );
}
