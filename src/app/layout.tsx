import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthProvider } from "@/lib/hooks/useAuth";
import JsonLd from "@/components/seo/JsonLd";
import GoogleAnalytics from "@/components/seo/GoogleAnalytics";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: {
    default: "Gramathu Glow - Natural & Authentic Herbal Care",
    template: "%s | Gramathu Glow"
  },
  description: "Discover handcrafted, 100% natural herbal products from rural India. Pure skin and hair care rooted in village traditions.",
  metadataBase: new URL('https://www.gramathuglow.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Gramathu Glow - Natural Skin & Hair Care",
    description: "Pure herbal products handcrafted in rural Tamil Nadu.",
    url: 'https://www.gramathuglow.com',
    siteName: 'Gramathu Glow',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Gramathu Glow - Natural Skin & Hair Care",
    description: "Pure herbal products handcrafted in rural Tamil Nadu.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Gramathu Glow",
    "url": "https://www.gramathuglow.com",
    "logo": "https://www.gramathuglow.com/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-9876543210",
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": "en"
    },
    "sameAs": [
      "https://facebook.com/gramathuglow",
      "https://instagram.com/gramathuglow",
      "https://twitter.com/gramathuglow"
    ]
  };

  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        <GoogleAnalytics />
        <JsonLd data={orgSchema} />
        <AuthProvider>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
