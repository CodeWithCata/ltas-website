import type { Metadata } from "next";
import { Inter } from "next/font/google";
import TopBar from "@/components/Home/TopBar";
import Navbar from "@/components/Home/Navbar";
import Footer from "@/components/Home/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Liceul Teoretic Anghel Saligny - Cernavodă",
  description:
    "Instituție de învățământ de prestigiu din Cernavodă. Tradiție, excelență academică și perspective moderne pentru viitorul tinerilor.",
  keywords: [
    "Liceul Teoretic Anghel Saligny",
    "Cernavodă",
    "liceu",
    "educație",
    "admitere",
    "bacalaureat",
  ],
  openGraph: {
    title: "Liceul Teoretic Anghel Saligny - Cernavodă",
    description:
      "Instituție de învățământ de prestigiu. Tradiție, excelență academică și perspective moderne.",
    type: "website",
    locale: "ro_RO",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro" className={inter.variable}>
      <body className="font-sans bg-background text-text-primary antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}