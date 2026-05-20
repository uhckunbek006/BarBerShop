import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import BookingModal from "@/components/BookingModal";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Premium Barbershop",
  description: "Your perfect style starts here. Premium barbershop services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${playfair.variable} scroll-smooth antialiased dark`}
    >
      <body className="min-h-screen flex flex-col bg-darker text-gray-100 font-sans">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <AuthModal />
        <BookingModal />
      </body>
    </html>
  );
}
