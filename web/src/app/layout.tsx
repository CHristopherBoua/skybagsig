import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
});
const sans = Manrope({ subsets: ["latin"], variable: "--font-body" });

const title = "Sky Baggage Signature — Premium Baggage Experience";
const description = "Services premium de bagages aériens. Achetez, revendez et suivez vos bagages.";

// Icons and share image come from the file conventions in src/app: icon.png, apple-icon.png, opengraph-image.jpg.
export const metadata: Metadata = {
  // Absolute URLs for the share image; set NEXT_PUBLIC_SITE_URL to the production domain.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title,
  description,
  applicationName: "Sky Baggage Signature",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Sky Baggage Signature",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#01162a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
