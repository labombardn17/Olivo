import localFont from "next/font/local";
import type { ReactNode } from "react";
import type { Lang } from "@/content/ui";
import { RootShell } from "@/components/shell/RootShell";
import "@/styles/tokens.css";
import "@/styles/site.css";
import { JsonLd } from "@/components/site/JsonLd";
import { SiteFrame } from "@/components/site/SiteFrame";
import { medicalBusiness, physician } from "@/lib/schema";

// Fonts ship with the site, so a build never depends on Google Fonts. Both are under the SIL Open Font License (see fonts/).
const cormorant = localFont({
  src: [
    { path: "../../fonts/cormorant-normal.woff2", weight: "400 600", style: "normal" },
    { path: "../../fonts/cormorant-italic.woff2", weight: "400 600", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
  variable: "--font-cormorant",
});
const figtree = localFont({ src: "../../fonts/figtree-normal.woff2", weight: "300 900", display: "swap", variable: "--font-figtree" });

/** Root layout body for the public site in one language: fonts, schema, header, main, footer, text bar. */
export function SiteRoot({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <RootShell lang={lang} palette="orchid">
      <div
        data-concept="site"
        className={`${cormorant.variable} ${figtree.variable} font-text`}
        style={{ ["--font-display-face" as string]: "var(--font-cormorant)", ["--font-text-face" as string]: "var(--font-figtree)", ["--font-mono-face" as string]: "var(--font-figtree)" }}
      >
        <JsonLd data={[medicalBusiness(), physician()]} />
        <SiteFrame lang={lang}>{children}</SiteFrame>
      </div>
    </RootShell>
  );
}
