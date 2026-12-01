"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import type { Lang } from "@/content/ui";
import { WIDGETS, isBookingKey, type BookingKey } from "./widgets";
import { bookingKeyForPath } from "./pages";

// Vagaro booking in a popup on the page the visitor is on. Every existing link
// to /book or /es/reservar opens it, narrowed to that page's treatments.
// Visiting /book, or any page with ?book=1, opens it on load; ?book=<key>
// (for example ?book=botox) opens that set, for ads, emails and Instagram.
// Cmd, Ctrl, Shift and middle clicks still open a normal new tab, and a link
// with data-no-booking-popup is left alone.
//
// It renders beside the page, never around it, so every page stays fully
// server-rendered. The query string is read in an effect for the same reason.

const BOOK_PATHS = new Set(["/book", "/es/reservar"]);
const words = {
  en: { title: (l: string) => `Book ${l}`, newTab: "Open in a new tab", close: "Close booking", loading: "Loading the calendar" },
  es: { title: (l: string) => `Reservar ${l}`, newTab: "Abrir en una pestaña nueva", close: "Cerrar la reserva", loading: "Cargando el calendario" },
};

function track(key: BookingKey) {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[]; gtag?: (...a: unknown[]) => void };
  w.dataLayer?.push({ event: "booking_open", booking_widget: key });
  w.gtag?.("event", "booking_open", { booking_widget: key });
}

const strip = (p: string) => p.replace(/\/$/, "") || "/";

export function BookingPopup({ lang }: { lang: Lang }) {
  const pathname = usePathname() || "/";
  const [key, setKey] = useState<BookingKey | null>(null);
  const opener = useRef<Element | null>(null);

  const open = useCallback((k?: BookingKey) => {
    opener.current = document.activeElement;
    const next = k ?? bookingKeyForPath(pathname);
    setKey(next);
    track(next);
  }, [pathname]);

  const close = useCallback(() => setKey(null), []);

  // Open on the booking page, or when the URL asks for it.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("book");
    if (isBookingKey(q)) open(q);
    else if (q !== null || BOOK_PATHS.has(strip(pathname))) open();
    // Only on navigation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Turn every "Book" link on the site into the popup for the current page.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement) || a.target === "_blank" || a.hasAttribute("data-no-booking-popup")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || !BOOK_PATHS.has(strip(url.pathname))) return;
      e.preventDefault();
      const q = url.searchParams.get("book");
      open(isBookingKey(q) ? q : undefined);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [open]);

  if (!key) return null;
  // Inside the site's concept wrapper (fonts and palette live there), outside the page root that goes inert.
  const host = document.querySelector("[data-concept]") ?? document.body;
  return createPortal(<Popup lang={lang} bookingKey={key} onClose={close} opener={opener} />, host);
}

function Popup({ lang, bookingKey, onClose, opener }: { lang: Lang; bookingKey: BookingKey; onClose: () => void; opener: { current: Element | null } }) {
  const w = words[lang];
  const widget = WIDGETS[bookingKey];
  const closeRef = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const site = document.querySelector("[data-site-root]");
    html.setAttribute("data-booking", "open");
    site?.setAttribute("inert", "");
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      html.removeAttribute("data-booking");
      site?.removeAttribute("inert");
      window.removeEventListener("keydown", onKey);
      // Back to the button that opened it, now that the page is no longer inert.
      const el = opener.current;
      if (el instanceof HTMLElement) el.focus();
    };
  }, [onClose, opener]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-booking-popup=""
      aria-labelledby="booking-title"
      lang={lang}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(26,18,32,0.6)] md:p-8"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="flex h-full w-full flex-col overflow-hidden bg-ground shadow-[var(--shadow-card-hover)] md:h-[min(860px,100%)] md:max-w-[45rem] md:rounded-[var(--r-card)]">
        <div className="flex items-center gap-3 border-b border-rule px-4 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
          <h2 id="booking-title" className="font-display flex-1 truncate text-[1.25rem] leading-tight">{w.title(widget[lang])}</h2>
          <a href={widget.url} target="_blank" rel="noopener noreferrer" data-no-booking-popup className="link-arrow whitespace-nowrap text-[0.8125rem]">{w.newTab}</a>
          <button ref={closeRef} type="button" onClick={onClose} aria-label={w.close} className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-[1.75rem] leading-none hover:bg-ground-2">
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="relative flex-1">
          {!loaded && <p className="absolute inset-0 grid place-items-center text-[0.9375rem] text-ink-2">{w.loading}</p>}
          <iframe src={widget.url} title={w.title(widget[lang])} onLoad={() => setLoaded(true)} allow="payment" className="absolute inset-0 h-full w-full border-0" />
        </div>
      </div>
    </div>
  );
}
