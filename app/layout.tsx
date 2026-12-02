import type { Metadata } from "next";
import { Jost, Libre_Baskerville } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { cn } from "@/lib/utils";

const jost = Jost({ subsets: ["latin"], variable: "--font-sans" });

const baskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-serif-heading",
});

export const metadata: Metadata = {
  title: "Pachamuthu Group of Institutions",
  description: "Arts & Science, Pharmacy, Nursing, Physiotherapy and Education colleges in Dharmapuri, Tamil Nadu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", jost.variable, baskerville.variable)}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
