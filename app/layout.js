import {
  Syne,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import GlobalTypographyEffect from "@/components/GlobalTypographyEffect";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  title: "PRELUDE | Guitar Learning Institute & Music Academy in Maheshtala, Kolkata",
  description:
    "Discover the art of guitar with PRELUDE. Acoustic, Electric, Classical, Beginner, and Advanced guitar training in Batanagar, Maheshtala, Kolkata.",
  keywords: [
    "PRELUDE Guitar Institute",
    "Guitar classes Maheshtala",
    "Guitar lessons Batanagar Kolkata",
    "Acoustic guitar training Kolkata",
    "Electric guitar academy",
    "Western guitar lessons",
  ],
  openGraph: {
    title: "PRELUDE – Guitar Learning Institute | Where Music Begins",
    description:
      "Every great musician starts with a single chord. Discover practical, music-focused guitar training at PRELUDE in Maheshtala, Kolkata.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="bg-obsidian text-offwhite antialiased selection:bg-crimson/35 selection:text-offwhite">
        <GlobalTypographyEffect />
        {children}
      </body>
    </html>
  );
}
