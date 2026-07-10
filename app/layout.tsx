import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileBookingBar } from "@/components/layout/mobile-booking-bar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ellora-guest-house.vercel.app"),
  title: {
    default: "Ellora Guest House",
    template: "%s | Ellora Guest House",
  },
  description:
    "A warm, well-appointed guest house in Borivali, Mumbai offering comfortable rooms, thoughtful service, and a peaceful stay for travellers and families.",
  keywords: [
    "guest house",
    "hotel",
    "Borivali",
    "Mumbai",
    "budget stay",
    "rooms",
    "accommodation",
    "lodging",
    "family stay",
    "business stay",
  ],
  authors: [{ name: "Ellora Guest House" }],
  openGraph: {
    title: "Ellora Guest House",
    description:
      "A warm, well-appointed guest house in Borivali, Mumbai offering comfortable rooms, thoughtful service, and a peaceful stay for travellers and families.",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 800,
        alt: "A bright, modern room at Ellora Guest House",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ellora Guest House",
    description:
      "A warm, well-appointed guest house in Borivali, Mumbai offering comfortable rooms, thoughtful service, and a peaceful stay for travellers and families.",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Ellora Guest House",
  description:
    "A warm, well-appointed guest house in Borivali, Mumbai offering comfortable rooms, thoughtful service, and a peaceful stay for travellers and families.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Borivali",
    addressRegion: "Maharashtra",
    addressCountry: "India",
  },
  telephone: "+91 98765 43210",
  url: "https://ellora-guest-house.vercel.app",
  priceRange: "₹₹",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-14 font-sans md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-button focus:bg-primary focus:px-4 focus:py-3 focus:text-text-inverse focus:outline-none focus:ring-2 focus:ring-text-inverse focus:ring-offset-2 focus:ring-offset-primary"
        >
          Skip to content
        </a>
        <Navbar />
        <div id="main" className="flex-1">
          {children}
        </div>
        <Footer />
        <MobileBookingBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </body>
    </html>
  );
}
