import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AnimatedNavFramer } from "@/components/ui/navigation-menu";
import Footer from "@/components/shared/Footer";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Mebel Kriya",
    default: "Mebel Kriya",
  },
  description: "Website Company Profile Mebel Premium",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${playfair.variable} scroll-smooth antialiased`}
    >
      <body className="bg-background-stitch text-on-background font-body-md overflow-x-hidden min-h-screen flex flex-col">
        <AnimatedNavFramer />
        {children}
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
