import { Montserrat, Amiko, Poppins, Space_Grotesk } from "next/font/google";

export const montserrat = Montserrat({
  subsets: ["latin"],
});

export const amiko = Amiko({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

export const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const space_grotesk = Space_Grotesk({
  subsets: ["latin"],
});
