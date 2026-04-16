import type { Metadata } from "next";
import { Geologica, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const geologica = Geologica({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "600", "700"],
});

export const metadata: Metadata = {
  title: "The Soriano Company – Junk Removal & Handyman | Merced, CA",
  description:
    "Merced's most trusted handyman and junk removal service. 56 five-star Google reviews. Open 24/7. Honest pricing, fast response. Serving Merced, Atwater, and Livingston. Call (209) 455-4500.",
  openGraph: {
    title: "The Soriano Company – Junk Removal & Handyman | Merced, CA",
    description:
      "56 five-star reviews. 24/7 availability. Honest pricing. Junk removal, handyman, painting, HVAC, and more. Serving Merced County.",
    siteName: "The Soriano Company",
    locale: "en_US",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "The Soriano Company – Junk Removal & Handyman",
  description:
    "Full-service handyman and junk removal business in Merced, CA. Open 24/7. Specializes in junk removal, handyman repairs, painting, HVAC, drywall, and more.",
  telephone: "(209) 455-4500",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2391 E Childs Ave",
    addressLocality: "Merced",
    addressRegion: "CA",
    postalCode: "95341",
    addressCountry: "US",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "56",
    bestRating: "5",
  },
  areaServed: ["Merced, CA", "Atwater, CA", "Livingston, CA"],
  founder: {
    "@type": "Person",
    name: "Saul Soriano",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geologica.variable} ${sourceSans3.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body style={{ fontFamily: "var(--font-body, 'Source Sans 3', sans-serif)" }}>
        {children}
      </body>
    </html>
  );
}
