import { DM_Sans, Cormorant_Garamond } from "next/font/google";

export const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});
export const editorial = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});
