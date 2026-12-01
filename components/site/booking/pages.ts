// Which booking widget each page opens. English slugs; Spanish pages map to
// their English twin. Anything not listed opens the full menu.
import type { BookingKey } from "./widgets";

// English slug -> widget. Spanish pages use the same slugs under /es/tratamientos, /es/inquietudes, /es/diario.
const TREATMENTS: Record<string, BookingKey> = {
  "body-contouring": "body",
  "facial-lifting": "facial-lifting",
  "injectables": "injectables",
  "skin-resurfacing": "skin-resurfacing",
  "laser-and-light": "lasers",
  "facials-and-peels": "facials",
  "sweat": "miradry",
  "wellness": "wellness",
  "removals": "removals",
  "emsculpt-neo": "emsculpt",
  "exion-body": "exion-body",
  "emsella": "emsella",
  "kybella": "kybella",
  "laser-lipo": "injectables-consult",  // clinic to confirm
  "miradry": "miradry",
  "emface": "face-sculpting",
  "exion-face": "face-sculpting",
  "pdo-threads": "injectables-consult",  // clinic to confirm
  "radiesse": "biostimulators",
  "botox-and-xeomin": "botox",
  "dermal-fillers": "dermal-filler",
  "revanesse-versa": "dermal-filler",
  "opus-plasma": "resurfacing",
  "co2-fractional-laser": "resurfacing",
  "erbium-resurfacing": "resurfacing",
  "exion-rf-microneedling": "microneedling",
  "opus-colibri": "resurfacing",
  "laser-hair-removal": "laser-hair",
  "ipl-photofacial": "ipl",
  "laser-genesis": "laser-genesis",
  "tattoo-removal": "removals",
  "vein-removal": "removals",
  "mole-removal": "removals",
  "hydrafacial": "facial",
  "glass-skin-facial": "facial",  // clinic to confirm
  "red-out-facial": "facial",
  "pca-chemical-peels": "chemical-peel",
  "diamondglow": "facial",
  "glo2facial": "facial",
  "dermaplaning": "facial",
  "lash-lift-and-tint": "lash-brow",
  "hydrojelly-mask": "facial",
  "iv-therapy": "iv",
  "glp-1-weight-management": "glp1",
  "hormone-therapy": "injectables-consult",  // clinic to confirm
  "emfemme-360": "intimate-wellness",
  "for-men": "all",
};

const CONCERNS: Record<string, BookingKey> = {
  "fine-lines-wrinkles": "wrinkles",
  "volume-loss": "volume",
  "sagging-skin": "sagging",
  "stubborn-fat": "stubborn-fat",
  "muscle-tone": "emsculpt",
  "double-chin": "double-chin",
  "skin-texture-scars": "texture",
  "sun-damage-pigment": "pigment",
  "acne-breakouts": "acne",
  "dull-tired-skin": "dull",
  "excessive-sweating": "miradry",
  "unwanted-hair": "laser-hair",
  "unwanted-tattoos": "removals",
  "veins-and-moles": "removals",
  "pelvic-floor": "pelvic",
  "low-energy": "energy",
};

const BLOG: Record<string, BookingKey> = {
  "when-moisturizer-is-not-enough": "facials",
  "wrinkle-relaxers-explained": "botox",
  "emsculpt-neo-what-to-expect": "emsculpt",
  "sweating-through-shirts-miradry-vs-other-options": "miradry",
  "hydrafacial-for-acne-prone-skin": "acne",
  "a-first-visit-to-olivo": "consultation",
  "emsculpt-neo-vs-exion-which-body-treatment": "body",
  "opus-plasma-vs-co2-choosing-your-resurfacing-depth": "resurfacing",
  "botox-cosmetic-vs-xeomin-what-is-actually-different": "botox",
  "hydrafacial-vs-chemical-peel-which-one-this-month": "facials",
  "laser-hair-removal-how-to-prepare-and-what-to-expect": "laser-hair",
  "emface-the-needle-free-option-explained": "face-sculpting",
  "medical-weight-management-what-a-physician-led-program-looks-like": "glp1",
  "skincare-routines-alastin-zo-skinbetter-how-the-clinic-chooses": "consultation",
};

const ES_SECTION: Record<string, string> = { tratamientos: "treatments", inquietudes: "concerns", diario: "blog", equipo: "team", ofertas: "offers" };

/** Landing pages for ads open only the advertised treatment. */
const OFFERS: Record<string, BookingKey> = { miradry: "miradry" };

/** Which booking widget a page opens. Anything not listed gets the full menu. */
export function bookingKeyForPath(pathname: string): BookingKey {
  let parts = (pathname.split(/[?#]/)[0] ?? "").split("/").filter(Boolean);
  if (parts[0] === "es") {
    parts = parts.slice(1);
    if (parts[0]) parts[0] = ES_SECTION[parts[0]] ?? parts[0];
  }
  const [section, slug] = parts;
  if (parts.length !== 2 || !slug) return "all";
  if (section === "treatments") return TREATMENTS[slug] ?? "all";
  if (section === "concerns") return CONCERNS[slug] ?? "all";
  if (section === "blog") return BLOG[slug] ?? "all";
  if (section === "offers") return OFFERS[slug] ?? "all";
  return "all";
}
