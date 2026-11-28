import boundaries from "./burundi-boundaries.json";

export const provinceDestinations = {
  Buhumuza: ["ruvubu-national-park"],
  Bujumbura: [
    "lake-tanganyika",
    "rusizi-national-park",
    "kibira-national-park",
  ],
  Burunga: ["karera-falls", "nyakazu", "source-du-nil"],
  Butanyerera: ["lake-rwihinda", "kibira-national-park"],
  Gitega: ["gitega", "gishora"],
} satisfies Record<keyof typeof boundaries, string[]>;

export type Province = keyof typeof provinceDestinations;
export const provinces = Object.keys(provinceDestinations) as Province[];
export const provinceBoundaries = boundaries;

export const boundarySource =
  "https://data.humdata.org/dataset/63148f32-4505-433d-b8ea-1fd8088b4bdf";
export const boundaryLicense =
  "https://creativecommons.org/licenses/by/3.0/igo/";
