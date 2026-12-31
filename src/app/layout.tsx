import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";
import { SITE } from "@/data/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileEmergencyBar } from "@/components/MobileEmergencyBar";
import { QuoteModalProvider } from "@/components/QuoteModalContext";
import { QuoteModal } from "@/components/QuoteModal";

export const viewport: Viewport = {
  themeColor: "#071B3A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default:
      "Commercial Fan Repairs | 24-Hour Extractor Fan Repair & TR19® Cleaning England & Wales",
    template: "%s | Commercial Fan Repairs",
  },
  description:
    "24-Hour Emergency Commercial Kitchen Extractor Fan Repair, Fault Diagnosis & TR19® Compliant Extraction Cleaning across England & Wales for commercial kitchens, restaurants, hotels & takeaways. Call 07517758507.",
  keywords: [
    "commercial fan repairs",
    "commercial extractor fan repair",
    "24 hour emergency extractor fan repair",
    "commercial kitchen extractor fan cleaning",
    "TR19 extractor fan cleaning",
    "commercial fan replacement England Wales",
    "restaurant extractor fan motor repair",
    "kitchen canopy fan breakdown",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: SITE.name,
    title:
      "Commercial Extractor Fan Repairs & Cleaning Across England & Wales | 24/7 Emergency Support",
    description:
      "24-Hour Emergency Breakdown Support, Fault Diagnosis & TR19® Compliant Extraction Cleaning for Commercial Kitchens, Restaurants, Hotels & Takeaways. Call 07517758507.",
    images: [
      {
        url: "/images/hero-engineer.jpg",
        width: 1408,
        height: 768,
        alt: "Commercial Fan Repairs engineer servicing an industrial commercial kitchen extractor fan",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  name: SITE.name,
  description:
    "24-Hour Emergency Commercial Kitchen Extractor Fan Repair, Fault Diagnosis, Replacement & TR19® Compliant Extraction Cleaning across England & Wales.",
  telephone: SITE.phoneInternational,
  email: SITE.email,
  areaServed: [
    "England",
    "Wales",
    "London",
    "South East England",
    "West Midlands",
    "North West England",
    "South West England",
    "Yorkshire",
    "North East England",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  serviceType: [
    "24-Hour Emergency Commercial Kitchen Extractor Fan Repair",
    "TR19 Compliant Commercial Extractor Fan Cleaning",
    "Commercial Fan Motor & Bearing Replacement",
    "Commercial Extraction Speed Controller Repair",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-navy text-surface antialiased flex flex-col">
        <QuoteModalProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileEmergencyBar />
          <QuoteModal />
        </QuoteModalProvider>
      </body>
    </html>
  );
}
