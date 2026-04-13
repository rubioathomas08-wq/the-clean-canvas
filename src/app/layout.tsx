import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "The Clean Canvas — Professional Painting Services in Murfreesboro, TN",
  description:
    "The Clean Canvas delivers flawless interior and exterior painting for homes and businesses in Murfreesboro, Tennessee. Transform your space with a team that cares about every detail.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "The Clean Canvas",
  description:
    "Professional interior and exterior painting services in Murfreesboro, TN.",
  telephone: "+1-615-796-6627",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4622 Cynthia Ln",
    addressLocality: "Murfreesboro",
    addressRegion: "TN",
    addressCountry: "US",
  },
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 35.8456,
      longitude: -86.3903,
    },
    geoRadius: "50000",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${dmSerif.variable} ${dmSans.variable} font-body antialiased bg-dark-bg text-off-white`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
