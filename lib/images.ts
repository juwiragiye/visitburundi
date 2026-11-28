// Stakeholder preview photography. See public/images/CREDITS.md.
export const images = {
  lake: "/images/lake-tanganyika.jpg",
  forest: "/images/kibira-forest.jpg",
  savanna: "/images/ruvubu-river.jpg",
  ruvubuLandscape: "/images/ruvubu-landscape.jpg",
  hills: "/images/rutovu-nile-pyramid.jpg",
  heritage: "/images/gitega-town-square.jpg",
  falls: "/images/karera-cascade.jpg",
  kareraTiers: "/images/karera-rock-tiers.jpg",
  wetland: "/images/rusizi-hippos.png",
  drums: "/images/royal-drummers.jpg",
  canyon: "/images/nyakazu-escarpment.jpg",
  nyakazuGorge: "/images/nyakazu-gorge.jpeg",
  rwihinda: "/images/lake-rwihinda.webp",
  countryside: "/images/burundi-countryside.jpg",
  food: "/images/burundi-stew-and-staple.jpg",
} as const;
export type ImageKey = keyof typeof images;
