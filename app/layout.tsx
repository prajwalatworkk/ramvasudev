import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AstroVasudev | Vedic Astrology Consultation",
  description:
    "AstroVasudev offers trusted Vedic astrology consultations for love, marriage, career, finance, horoscope matching, and remedies.",
  keywords: [
    "AstroVasudev",
    "Vedic astrology",
    "astrology consultation",
    "love marriage astrology",
    "career astrology",
    "kundali matching"
  ]
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
