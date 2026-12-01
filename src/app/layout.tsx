import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
});

const SITE_URL = "https://photography-portfolio-yeash2.vercel.app";
const OG_IMAGE =
  "https://drive.google.com/thumbnail?id=1XxenXB-fl2bPl5k5OrmUfAi5slgNHxd4&sz=w1600";

export const metadata: Metadata = {
  title: "Yeash Ahmed — Photography Portfolio",
  description:
    "Travel photography across Bangladesh — Sylhet, Rangamati and Barguna — by Yeash Ahmed.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Yeash Ahmed — Photography Portfolio",
    description:
      "Travel photography across Bangladesh — Sylhet, Rangamati and Barguna — by Yeash Ahmed.",
    url: SITE_URL,
    siteName: "Yeash Ahmed — Photography Portfolio",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1600, height: 900, alt: "Buffalo on the Riverbank, Sylhet" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yeash Ahmed — Photography Portfolio",
    description:
      "Travel photography across Bangladesh — Sylhet, Rangamati and Barguna — by Yeash Ahmed.",
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} bg-[#0d0e11] text-[#f2f3f5] antialiased`}
        style={{ fontFamily: "var(--font-sans), system-ui, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
