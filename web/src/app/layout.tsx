import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Masjid Baiturrohiem | Sribit Delanggu",
  description: "Pusat ibadah dan dakwah digital Masjid Baiturrohiem Sribit, Delanggu, Klaten.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      {/* Gabungan CSS Variables, Font Default, dan Sticky Footer Logic */}
      <body className={`${montserrat.variable} ${poppins.variable} font-poppins min-h-screen flex flex-col bg-white antialiased`}>
        
        <Navbar />

        {/* flex-1 memastikan konten mengisi ruang yang tersedia sehingga footer tetap di bawah */}
        <main className="flex-1">
          {children}
        </main>

        <Footer />

      </body>
    </html>
  );
}