import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins"
});

export const metadata: Metadata = {
  title: "Soumyajit Nandi | Full Stack Developer",
  description: "Personal portfolio of Soumyajit Nandi, a Full Stack Developer based in Bengaluru, India.",
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} antialiased bg-[var(--background)] text-[var(--foreground)]`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
