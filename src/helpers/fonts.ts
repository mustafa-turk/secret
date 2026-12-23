import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";

export const defaultFont = Schibsted_Grotesk({
  subsets: ["latin"],
});

export const codeFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: "500",
});
