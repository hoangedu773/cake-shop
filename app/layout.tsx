import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sweet Bakery - Nơi Mỗi Chiếc Bánh Kể Một Câu Chuyện Ngọt Ngào",
  description: "Bánh ngọt thủ công, được làm từ tình yêu và nguyên liệu tươi ngon mỗi ngày.",
};

import { Toaster } from "sonner";
import SessionProvider from "@/components/providers/session-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background-light dark:bg-background-dark font-body antialiased flex flex-col",
          playfair.variable,
          montserrat.variable
        )}
      >
        <SessionProvider>
          <Header />
          <main id="main-content" className="flex-grow pt-20">
            {children}
          </main>
          <Footer />
          <Toaster position="top-center" richColors />
        </SessionProvider>
      </body>
    </html>
  );
}
