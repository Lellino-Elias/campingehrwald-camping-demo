import type { CampsiteConfig } from "../types";

/**
 * Camping Dr. Lauth · Ehrwald (Tirol) — Quelle: campingehrwald.at (raw/digest).
 * 100 % quellenbasiert. Design FIX: kein theme (Original-Palette), heroVariant "center".
 */
const IMG = "/campsites/campingehrwald";

const campingehrwald: CampsiteConfig = {
  name: "Camping Dr. Lauth",
  shortName: "Dr. Lauth",
  slug: "campingehrwald",
  ort: "Ehrwald",
  region: "Tirol",
  brandKind: "Camping am Fuß der Zugspitze",
  regionLong: "Tiroler Zugspitz Arena · Tirol · Österreich",

  heroVariant: "center",

  claim: "Dein Bergurlaub am Fuß der Zugspitze",
  claimEmphasis: "am Fuß der Zugspitze",
  emailDetail: "eure Lage am Fuß der Zugspitze",
  intro:
    "Terrassierte Wiesenplätze, ein beheizter Pool und das eigene „Campingstüble“ — bei Angie und Mehmet campst du ruhig im Grünen, rundherum die Berge des Ehrwalder Beckens.",

  logo: { src: `${IMG}/logo.png`, alt: "Camping Dr. Lauth Logo" },

  statement: {
    text: "Hier stellst du dein Vorzelt mitten in die Tiroler Bergwelt — die Zugspitze immer im Blick.",
    emphasis: "die Zugspitze immer im Blick",
  },

  pillars: [
    { title: "Mitten in den Bergen", text: "Terrassierte Plätze auf gepflegtem Wiesengrund, ringsum die Gipfel der Tiroler Zugspitz Arena.", image: { src: `${IMG}/pillar-bergblick.webp`, alt: "Stellplätze des Camping Dr. Lauth vor dem Zugspitzmassiv" } },
    { title: "Eigenes Restaurant", text: "Im „Campingstüble“ gibt es österreichische und italienische Küche, auch zum Mitnehmen.", image: { src: `${IMG}/pillar-restaurant.webp`, alt: "Restaurant Campingstüble mit überdachter Terrasse" } },
    { title: "Persönlich geführt", text: "Schon in den 1950er-Jahren gegründet und bis heute als kleiner Familienbetrieb persönlich geführt.", image: { src: `${IMG}/pillar-rezeption.webp`, alt: "Rezeption des Camping Dr. Lauth mit Blick auf die Sonnenspitze" } },
  ],

  usps: ["Beheizter Pool", "Eigenes Restaurant", "Ferienwohnungen am Platz", "Spielplatz & Tischtennis", "WLAN inklusive", "Hunde willkommen"],

  trust: {
    heading: "Warum Gäste seit den 50ern wiederkommen",
    headingEmphasis: "seit den 50ern",
    intro:
      "In den 1950er-Jahren von Dr. Emil Lauth gegründet und bis heute familiär geführt: ein terrassierter Platz mit eigenem Restaurant, beheiztem Pool und Ferienwohnungen — ehrlich, ruhig und mittendrin in den Bergen.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/hero-luftbild.webp`, alt: "Luftaufnahme: Camping Dr. Lauth vor Zugspitze und Sonnenspitze" },
  },

  breather: {
    image: { src: `${IMG}/breather-tal.webp`, alt: "Blick über das Ehrwalder Becken zur Sonnenspitze" },
    line: "Rundherum nur Wiesen, Wald und die Tiroler Gipfel.",
  },

  camping: {
    heading: "Dein Platz im Ehrwalder Becken",
    intro:
      "55 Dauerstellplätze und 45 Plätze für Durchreisende, alle auf gepflegtem Wiesengrund — dazu Restaurant, Pool, Spielplatz und WLAN.",
    features: [
      { title: "Wiesenplätze im Abendlicht", text: "Ebene Plätze auf Wiesengrund, im Hintergrund das Zugspitzmassiv in der warmen Abendsonne.", image: { src: `${IMG}/camp-stellplatz-abend.webp`, alt: "Stellplätze mit Zelten vor der abendlichen Zugspitze" } },
      { title: "Beheizter Pool", text: "Das beheizte Becken misst 6,9 × 2,9 m und sorgt für Abkühlung mit Blick aufs Zugspitzmassiv.", image: { src: `${IMG}/camp-pool.webp`, alt: "Beheizter Pool des Camping Dr. Lauth vor dem Zugspitzmassiv" } },
      { title: "Restaurant „Campingstüble“", text: "Gemütliche Stube mit Terrasse — österreichische und italienische Gerichte, auch zum Mitnehmen.", image: { src: `${IMG}/camp-restaurant-innen.webp`, alt: "Eingedeckte Tische im Restaurant Campingstüble" } },
      { title: "Plätze mit Panoramablick", text: "Vom Stellplatz schaust du direkt auf die markante Sonnenspitze und das umliegende Bergpanorama.", image: { src: `${IMG}/camp-panorama.webp`, alt: "Wohnwagen am Camping Dr. Lauth mit Bergblick" } },
      { title: "Überschaubar & ruhig", text: "Ein klar gegliederter, ruhiger Platz im Grünen — die Bushaltestelle liegt direkt davor.", image: { src: `${IMG}/camp-luftbild.webp`, alt: "Luftbild des überschaubaren Campingplatzes im Wald" } },
      { title: "Mitten in der Bergwelt", text: "Wiese, Wald und Gipfel ringsum: Der Platz liegt eingebettet mitten in die Tiroler Natur.", image: { src: `${IMG}/camp-bergwelt.webp`, alt: "Camping Dr. Lauth eingebettet in die Tiroler Bergwelt" } },
    ],
  },

  mobilheime: {
    heading: "Unsere vier Ferienwohnungen",
    intro:
      "Im neu gebauten Gebäude vermieten wir vier moderne Ferienwohnungen — hell, gemütlich und voll ausgestattet, gleich am Platz.",
    items: [
      { name: "Wetterstein", kind: "3-Zimmer-Ferienwohnung", text: "Die größte der vier Wohnungen: drei Zimmer und ein offener Wohn-Koch-Bereich unter Holzbalken.", image: { src: `${IMG}/fewo-wetterstein.webp`, alt: "Heller Wohn-Koch-Bereich der Ferienwohnung Wetterstein" } },
      { name: "Daniel", kind: "2-Zimmer-Ferienwohnung", text: "Zwei Zimmer mit gemütlichem Sofa, Essplatz und moderner Küchenzeile unter sichtbaren Holzbalken.", image: { src: `${IMG}/fewo-daniel.webp`, alt: "Wohnzimmer mit Küche der Ferienwohnung Daniel" } },
      { name: "Zugspitze", kind: "2-Zimmer-Ferienwohnung", text: "Helle Zwei-Zimmer-Wohnung mit Wohnküche und Couch — ideal für den Urlaub zu zweit oder zu viert.", image: { src: `${IMG}/fewo-zugspitze.webp`, alt: "Schlafzimmer der Ferienwohnung Zugspitze mit Doppelbett und Schrankwand" } },
    ],
  },

  kinder: {
    heading: "Spielplatz, Tischtennis & Pool",
    intro:
      "Direkt am Platz: ein Spielplatz mit Klettergerüst, Tischtennis und der beheizte Pool — Kinder sind hier den ganzen Tag draußen.",
    features: [
      { title: "Spielplatz mit Klettergerüst", text: "Klettergerüst, Rutsche und Schaukel auf grüner Wiese, im Hintergrund die Tiroler Berge.", image: { src: `${IMG}/kids-spielplatz.webp`, alt: "Spielplatz mit Klettergerüst vor der Bergkulisse" } },
      { title: "Tischtennis & Spielbereich", text: "Tischtennisplatte und eine Spielecke mit Lounge-Möbeln liegen gleich neben dem Spielplatz.", image: { src: `${IMG}/kids-tischtennis.webp`, alt: "Tischtennisplatte und Spielbereich am Camping Dr. Lauth" } },
    ],
  },

  aktivitaeten: {
    heading: "Was du rund um Ehrwald erleben kannst",
    intro:
      "Wandern, Klettern und Mountainbiken im Sommer, Skifahren, Rodeln und Eislaufen im Winter — die Tiroler Zugspitz Arena beginnt direkt vor dem Platz.",
    items: [
      { title: "Wandern & Bergtouren", text: "Markierte Wege führen aus dem Becken hinauf zur Sonnenspitze und in die Mieminger Kette.", image: { src: `${IMG}/akt-wandern.webp`, alt: "Sonnenspitze und Bergpanorama über Ehrwald" } },
      { title: "Ehrwald entdecken", text: "Das Dorf mit Viadukt und Kirche liegt nur wenige Gehminuten vom Campingplatz entfernt.", image: { src: `${IMG}/akt-ehrwald.webp`, alt: "Ortschaft Ehrwald mit Viadukt vor bewaldetem Hang" } },
      { title: "Rad & Ausflüge", text: "Vom Ehrwalder Becken aus erkundest du die Region mit dem Rad oder auf Tagestouren.", image: { src: `${IMG}/akt-dorf.webp`, alt: "Ortskern von Ehrwald mit Kirche vor grünen Feldern" } },
    ],
  },

  anreise: {
    heading: "Dein Weg nach Ehrwald",
    modes: [
      { title: "Mit dem Auto", text: "Über die Fernpassstraße (B179) nach Ehrwald, dann der Zugspitzstraße folgen — der Platz ist beschildert." },
      { title: "Mit der Bahn", text: "Der Bahnhof Ehrwald-Zugspitzbahn liegt im Ort; die Außerfernbahn verbindet Reutte und Garmisch-Partenkirchen." },
      { title: "Mit dem Flugzeug", text: "Die nächsten Flughäfen sind Innsbruck (rund 1 Std) und München (rund 1,5 Std)." },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Platz",
    headingEmphasis: "Eindrücke",
    intro: "Bergkulisse, Küche und Ferienwohnungen — ein paar Bilder von Camping Dr. Lauth.",
    tag: "Camping Dr. Lauth · Ehrwald",
    moreCount: 24,
    images: [
      { src: `${IMG}/galerie-luft.webp`, alt: "Luftaufnahme des Platzes mit Ehrwald und Sonnenspitze im Abendlicht" },
      { src: `${IMG}/galerie-teller.webp`, alt: "Gericht aus dem Restaurant Campingstüble mit Salat" },
      { src: `${IMG}/galerie-dessert.webp`, alt: "Tiramisu aus dem Restaurant Campingstüble" },
      { src: `${IMG}/galerie-fewo-grubig.webp`, alt: "Moderne Küchenzeile in der Ferienwohnung Grubig" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz am Fuß der Zugspitze",
    headingEmphasis: "am Fuß der Zugspitze",
    intro: "Sag uns Zeitraum und Personen — Angie und Mehmet melden sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote: "ab-Preise pro Nacht inkl. 2 Personen · zzgl. Kurtaxe € 3 pro Person/Nacht, Strom € 0,90/kWh und Pkw € 10 — Preise von der Website.",
    highlight: { title: "Bergblick inklusive", text: "Von fast jedem Platz schaust du auf Zugspitze und Sonnenspitze." },
    categories: [
      { id: "zelt", label: "Zeltplatz", perNight: 36, perExtraGuest: 13 },
      { id: "bus", label: "Campingbus bis 5 m", perNight: 40, perExtraGuest: 13 },
      { id: "wohnwagen", label: "Wohnwagen / Wohnmobil", perNight: 60, perExtraGuest: 13 },
    ],
  },

  kontakt: {
    tel: "+43 676 7263585",
    telHref: "tel:+436767263585",
    mail: "info@campingehrwald.at",
    adresse: "Zugspitzstraße 34 · 6632 Ehrwald · Tirol",
    coords: { lat: 47.4112662, lng: 10.9241045 },
  },

  languages: ["DE", "EN", "NL"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Pool & Restaurant", href: "#camping" },
    ]},
    { label: "Ferienwohnungen", href: "#mobilheime" },
    { label: "Aktiv", href: "#aktivitaeten" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default campingehrwald;
