import type { Metadata } from "next";
import { Roboto, Urbanist } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { cn } from "@/lib/utils";

const roboto = Roboto({ subsets: ["latin"], variable: "--font-sans" });

const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-serif-heading" });

export const metadata: Metadata = {
  title: "Pachamuthu Group of Institutions",
  description: "Arts & Science, Pharmacy, Nursing, Physiotherapy and Education colleges in Dharmapuri, Tamil Nadu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", roboto.variable, urbanist.variable)}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
