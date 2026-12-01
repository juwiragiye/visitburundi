// Starter listings for the stakeholder preview, sourced from each hotel.
export type Hotel = {
  id: string;
  name: string;
  city: "Bujumbura" | "Gitega";
  website: `https://${string}`;
  image: `/images/${string}`;
};

export const hotels = [
  {
    id: "club-du-lac",
    name: "Hôtel Club du Lac Tanganyika",
    city: "Bujumbura",
    website: "https://www.hotelclubdulac.com/fr/",
    image: "/images/hotel-club-du-lac.webp",
  },
  {
    id: "kiriri-garden",
    name: "Kiriri Garden Hotel",
    city: "Bujumbura",
    website: "https://kiririgardenhotel.com/",
    image: "/images/kiriri-garden-hotel.webp",
  },
  {
    id: "matergo",
    name: "Matergo Hotel",
    city: "Gitega",
    website: "https://www.matergohotel.bi/",
    image: "/images/matergo-hotel.webp",
  },
] as const satisfies readonly Hotel[];
