import { Tiro_Devanagari_Sanskrit } from "next/font/google";

/** Book serif with Devanagari: value headings and the avatars' Sanskrit names. */
export const tiro = Tiro_Devanagari_Sanskrit({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["devanagari", "latin", "latin-ext"],
  display: "swap",
});
