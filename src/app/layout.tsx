import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alex Rivera — Full Stack Developer | Architect.io",
  description:
    "Full Stack Developer specializing in Next.js, TypeScript, and scalable web architecture. Building performant, beautiful digital products.",
  keywords: ["Full Stack Developer", "Next.js", "React", "TypeScript", "Portfolio"],
  authors: [{ name: "Alex Rivera" }],
  openGraph: {
    title: "Alex Rivera — Full Stack Developer",
    description: "Building scalable, modern web applications with a focus on performance and design.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="noise min-h-screen bg-[#05050a] text-slate-200 flex flex-col antialiased">
        {/* Radial bg gradient */}
        <div className="fixed inset-0 -z-20 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.12)_0%,transparent_70%)]" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_bottom_right,rgba(34,211,238,0.06)_0%,transparent_70%)]" />
          <div className="dot-grid absolute inset-0 opacity-100" />
        </div>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
