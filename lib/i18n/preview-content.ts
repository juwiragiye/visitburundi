import type { Destination } from "@/data/destinations";
import type { Experience } from "@/data/experiences";
import type { SampleItinerary } from "@/data/sampleItineraries";
import type { Locale } from "./locales";

type Copy = {
  destinations: Record<string, { name: string; summary: string }>;
  experiences: Record<
    Experience["icon"],
    { name: string; description: string }
  >;
  itineraries: Record<string, { title: string; description: string }>;
  labels: Record<string, string>;
};

const copy: Record<Exclude<Locale, "en">, Copy> = {
  fr: {
    destinations: {
      "lake-tanganyika": {
        name: "Lac Tanganyika",
        summary: "Des journées paisibles au bord de l’eau.",
      },
      "kibira-national-park": {
        name: "Parc national de la Kibira",
        summary: "Au cœur de la forêt des hautes terres.",
      },
      "ruvubu-national-park": {
        name: "Parc national de la Ruvubu",
        summary: "De grands horizons le long de la rivière.",
      },
      "source-du-nil": {
        name: "Source du Nil à Rutovu",
        summary: "Une petite source, une longue histoire.",
      },
      gitega: {
        name: "Gitega",
        summary: "Une capitale où l’histoire se lit dans les rues.",
      },
      "karera-falls": {
        name: "Chutes de Karera",
        summary: "Suivez le bruit des cascades.",
      },
      "rusizi-national-park": {
        name: "Parc national de la Rusizi",
        summary: "Là où la rivière rejoint le lac.",
      },
      gishora: {
        name: "Tambourinaires royaux de Gishora",
        summary: "Un rythme transmis de génération en génération.",
      },
      nyakazu: {
        name: "Faille de Nyakazu",
        summary: "Une entaille spectaculaire dans les hautes terres.",
      },
      "lake-rwihinda": {
        name: "Lac Rwihinda",
        summary: "Une autre façon de prendre le temps au bord de l’eau.",
      },
    },
    experiences: {
      culture: {
        name: "Traditions vivantes",
        description:
          "Rencontrez celles et ceux qui font vivre les traditions et écoutez leurs récits.",
      },
      nature: {
        name: "Forêts et zones humides",
        description:
          "De la canopée aux rives, prenez le temps d’observer le paysage avec un guide.",
      },
      lake: {
        name: "Au bord de l’eau",
        description:
          "Les grands horizons du Tanganyika et les paysages plus intimes des lacs du nord.",
      },
      adventure: {
        name: "Cascades et points de vue",
        description:
          "Préparez vos sorties dans les hautes terres avec des conseils locaux à jour.",
      },
      food: {
        name: "À la table burundaise",
        description:
          "Demandez ce qui se prépare aujourd’hui et découvrez les ingrédients du quotidien.",
      },
      heritage: {
        name: "La mémoire des lieux",
        description:
          "Découvrez les liens entre paysages, mémoire et traditions avec celles et ceux qui les préservent.",
      },
    },
    itineraries: {
      lakeside: {
        title: "Bujumbura et les rives du lac",
        description:
          "Prévoyez des pauses au bord du lac et organisez séparément une visite en zone humide.",
      },
      "living-culture": {
        title: "Au fil des traditions vivantes",
        description:
          "Une idée de parcours entre Gitega, les tambours royaux et les hautes terres.",
      },
      "southern-landscapes": {
        title: "Cascades et paysages du sud",
        description:
          "Une idée de parcours entre lac, collines et escarpements à faire valider sur place.",
      },
    },
    labels: {
      Adventure: "Aventure",
      Culture: "Culture",
      Heritage: "Patrimoine",
      "Lakes & beaches": "Lacs et plages",
      "Nature & wildlife": "Nature et faune",
      "Central highlands": "Hautes terres centrales",
      "Eastern landscapes": "Paysages de l’est",
      "Northern highlands": "Hautes terres du nord",
      "Northern lakes": "Lacs du nord",
      "Southern highlands": "Hautes terres du sud",
      "Western lakeshore": "Rives de l’ouest",
      "Dry season": "Saison sèche",
      "Year-round planning": "Préparation toute l’année",
    },
  },
  rn: {
    destinations: {
      "lake-tanganyika": {
        name: "Ikiyaga Tanganyika",
        summary: "Akanya ko kuruhukira ku nkengera z’ikiyaga.",
      },
      "kibira-national-park": {
        name: "Ishamba rya Kibira",
        summary: "Tembera mw’ishamba ryo mu misozi.",
      },
      "ruvubu-national-park": {
        name: "Ipariki y’Ruvubu",
        summary: "Menya ibibaya vyo ku ruzi Ruvubu.",
      },
      "source-du-nil": {
        name: "Isôko rya Nili i Rutovu",
        summary: "Isôko ritoya rifise inkuru ndende.",
      },
      gitega: {
        name: "Gitega",
        summary: "Igisagara gikuru kibitse amateka y’Uburundi.",
      },
      "karera-falls": {
        name: "Amasumo ya Karera",
        summary: "Kurikira ijwi ry’amazi asuma.",
      },
      "rusizi-national-park": {
        name: "Ipariki ya Rusizi",
        summary: "Aho uruzi ruhurira n’ikiyaga.",
      },
      gishora: {
        name: "Abatimbo b’i Gishora",
        summary: "Umurisho w’ingoma uhererekanwa mu runganwe.",
      },
      nyakazu: {
        name: "Inyenga ya Nyakazu",
        summary: "Ahantu h’imanga hagati mu misozi.",
      },
      "lake-rwihinda": {
        name: "Ikiyaga Rwihinda",
        summary: "Akanya k’amahoro ku nkengera z’ikiyaga.",
      },
    },
    experiences: {
      culture: {
        name: "Imico ikiriho",
        description:
          "Hura n’ababungabunga imico y’Uburundi, wumvirize inkuru zabo.",
      },
      nature: {
        name: "Amashamba n’ibishanga",
        description:
          "Fata akanya ko kwitegereza ibidukikije uri kumwe n’uwurongora ingenzi.",
      },
      lake: {
        name: "Ku nkengera z’ibiyaga",
        description: "Menya ikiyaga Tanganyika n’ibiyaga vyo mu buraruko.",
      },
      adventure: {
        name: "Amasumo n’imisozi",
        description:
          "Baza abaho amakuru mashasha imbere yo gutegura urugendo mu misozi.",
      },
      food: {
        name: "Imfungurwa z’i Burundi",
        description:
          "Baza ivyateguwe uno musi, umenye ivyo abantu baho bakunda gufungura.",
      },
      heritage: {
        name: "Iragi n’amateka",
        description:
          "Menya amateka y’aho utemberera ubifashijwemwo n’ababungabunga iragi ryaho.",
      },
    },
    itineraries: {
      lakeside: {
        title: "Bujumbura n’inkengera z’ikiyaga",
        description:
          "Tegura akanya ko kuruhuka ku kiyaga n’urugendo rutandukanye mu bishanga.",
      },
      "living-culture": {
        title: "Urugendo mu mico y’Uburundi",
        description:
          "Iciyumviro c’urugendo i Gitega, ku ngoma z’i Gishora no mu misozi.",
      },
      "southern-landscapes": {
        title: "Amasumo n’imisozi yo mu bumanuko",
        description:
          "Iciyumviro c’urugendo hagati y’ikiyaga, imisozi n’imanga. Banza ubaze abaho.",
      },
    },
    labels: {
      Adventure: "Gutembera",
      Culture: "Imico",
      Heritage: "Iragi",
      "Lakes & beaches": "Ibiyaga n’inkengera",
      "Nature & wildlife": "Ibidukikije n’ibikoko",
      "Central highlands": "Imisozi yo hagati",
      "Eastern landscapes": "Ubuseruko",
      "Northern highlands": "Imisozi yo mu buraruko",
      "Northern lakes": "Ibiyaga vyo mu buraruko",
      "Southern highlands": "Imisozi yo mu bumanuko",
      "Western lakeshore": "Inkengera yo mu burengero",
      "Dry season": "Ici",
      "Year-round planning": "Gutegura mu mwaka wose",
    },
  },
};

export function destinationCopy(locale: Locale, destination: Destination) {
  return locale === "en"
    ? destination
    : (copy[locale].destinations[destination.slug] ?? destination);
}

export function experienceCopy(locale: Locale, experience: Experience) {
  return locale === "en"
    ? experience
    : copy[locale].experiences[experience.icon];
}

export function itineraryCopy(locale: Locale, trip: SampleItinerary) {
  return locale === "en" ? trip : (copy[locale].itineraries[trip.id] ?? trip);
}

export function destinationLabel(locale: Locale, value: string) {
  return locale === "en" ? value : (copy[locale].labels[value] ?? value);
}
