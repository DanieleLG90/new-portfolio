import "@/app/globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Inter, Geist } from "next/font/google";
import type { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Daniele Lorenzo Giacomazzi | Freelance Web Developer",
    template: "%s | Daniele Lorenzo Giacomazzi",
  },
  description:
    "Daniele Lorenzo Giacomazzi — freelance web developer full-stack based in Italy. I build fast, multilingual websites with React, Next.js, TypeScript and Tailwind CSS. Available for projects.",
  keywords: [
    "Freelance Web Developer",
    "Developer Full-Stack",
    "React Developer",
    "Next.js",
    "Tailwind CSS",
    "TypeScript",
    "wordpress",
    "Web Developer Italy",
  ],
  authors: [{ name: "Daniele Lorenzo Giacomazzi" }],
  openGraph: {
    title: "Daniele Lorenzo Giacomazzi | Freelance Web Developer",
    description:
      "Freelance web developer based in Italy. Fast, multilingual websites with React, Next.js, TypeScript and Tailwind CSS. Available for projects.",
    url: "https://new-portfolio-dlg.vercel.app", // Aggiorna col dominio personalizzato appena lo colleghi
    siteName: "Daniele Lorenzo Giacomazzi — Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Daniele Lorenzo Giacomazzi — Freelance Web Developer Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniele Lorenzo Giacomazzi | Freelance Web Developer",
    description:
      "Freelance web developer based in Italy. Fast, multilingual websites with React, Next.js, TypeScript and Tailwind CSS.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${geist.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased font-sans">
        <ThemeProvider>
          
          <Header />
          
          <main className="flex-1">
            {children}
          </main>
          
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}