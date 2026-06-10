import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { ThemeProvider, LangProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import { Footer, FloatingWhatsApp } from "@/components/ContactAndFooter";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sarhadrealestate.af"),
  title: {
    default: "Sarhad Real Estates | Premium Properties in Afghanistan",
    template: "%s | Sarhad Real Estates",
  },
  description:
    "Find premium properties in Kabul and across Afghanistan. Buy, sell, and rent houses, apartments, villas, and commercial properties with Afghanistan's most trusted real estate agency.",
  keywords: [
    "real estate Afghanistan", "Kabul property", "Afghanistan homes",
    "Kabul real estate", "buy house Kabul", "rent apartment Kabul",
    "Wazir Akbar Khan property", "Shahr-e Naw", "Afghanistan real estate agency",
  ],
  authors: [{ name: "Sarhad Real Estates" }],
  creator: "Sarhad Real Estates",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sarhadrealestate.af",
    title: "Sarhad Real Estates | Premium Properties in Afghanistan",
    description: "Find premium properties in Kabul and across Afghanistan with trusted agents.",
    siteName: "Sarhad Real Estates",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Sarhad Real Estates",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarhad Real Estates | Premium Properties in Afghanistan",
    description: "Find premium properties in Kabul and across Afghanistan.",
    images: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80"],
  },
  robots: { index: true, follow: true },
  alternates: {
    languages: {
      en: "/en",
      fa: "/fa",
      ps: "/ps",
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700;800&family=Vazirmatn:wght@300;400;500;600;700;800&family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.variable} ${poppins.variable} antialiased bg-white dark:bg-navy-dark text-slate-900 dark:text-white transition-colors duration-300`}>
        <ThemeProvider>
          <LangProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <FloatingWhatsApp />
          </LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
