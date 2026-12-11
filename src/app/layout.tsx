import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Amiri } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300","400","500","600","700"], style: ["normal","italic"], variable: "--font-cormorant", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["300","400","500","600","700"], variable: "--font-manrope", display: "swap" });
// Using Amiri for that authentic, elegant calligraphy look
const arabic = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic", display: "swap" });

export const metadata: Metadata = {
  title: "Rizwan & Rumana — Wedding Invitation",
  description: "With the blessings of the Almighty, we joyfully invite you to celebrate the wedding of Rizwan & Rumana — 26 December 2026.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} ${arabic.variable}`}>
      <body>{children}</body>
    </html>
  );
}