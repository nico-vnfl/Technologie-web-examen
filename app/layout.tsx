// structure commune à TOUTES les pages : Navbar en haut, page au milieu, Footer en bas
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// EXAM: nom du site de l'énoncé (titre de l'onglet)
export const metadata: Metadata = {
  title: "Gabarit examen 2",
  description: "Gabarit examen 2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* flex-col + flex-1 => le footer reste en bas même si la page est vide */}
      <body className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <header>
          <Navbar />
        </header>

        {/* le seul <main> du site : les pages utilisent <section> ou <article> */}
        <main className="flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
