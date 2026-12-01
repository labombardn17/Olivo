import { site } from "@/content/site";
import { ui, type Lang } from "@/content/ui";
import { href } from "@/lib/i18n";

/**
 * The booking card on /book. The popup (components/site/booking) opens on its
 * own when someone lands here; this button reopens it after they close it.
 */
export function BookingWidget({ lang = "en" }: { lang?: Lang }) {
  const t = ui(lang).pages.book;
  return (
    <div className="card flex min-h-[26rem] flex-col items-center justify-center p-8 text-center">
      <p className="kicker">{t.widgetKicker}</p>
      <h2 className="font-display mt-3 text-[1.9rem] leading-tight">{t.widgetTitle}</h2>
      <p className="mt-3 max-w-[40ch] text-[0.9375rem] text-ink-2">{t.widgetLine}</p>
      <a href={href(lang, site.booking)} className="btn btn-primary mt-7">{t.open}</a>
      <a href={site.bookingExternal} target="_blank" rel="noopener noreferrer" className="link-arrow mt-4 text-[0.875rem]">{t.newTab}</a>
    </div>
  );
}
