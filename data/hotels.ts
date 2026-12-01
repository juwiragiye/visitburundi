// Starter listings for the stakeholder preview, sourced from each hotel.
export type Hotel = {
  id: string;
  name: string;
  city: "Bujumbura" | "Gitega";
  website: `https://${string}`;
};

export const hotels = [
  {
    id: "club-du-lac",
    name: "Hôtel Club du Lac Tanganyika",
    city: "Bujumbura",
    website: "https://www.hotelclubdulac.com/fr/",
  },
  {
    id: "kiriri-garden",
    name: "Kiriri Garden Hotel",
    city: "Bujumbura",
    website: "https://kiririgardenhotel.com/",
  },
  {
    id: "matergo",
    name: "Matergo Hotel",
    city: "Gitega",
    website: "https://www.matergohotel.bi/",
  },
] as const satisfies readonly Hotel[];
