import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/common/navbar";

import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import Footer from "./_components/footer";
import { SITE_URL } from "@/lib/site";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL), // confirm your real domain
  title: {
    default: "Kang Sayoer - Supplier Sayur, Buah & Bahan FnB di Medan",
    template: "%s | Kang Sayoer",
  },
  description:
    "Mitra kebutuhan FnB di Medan: sayur segar, buah, rempah, minyak & saus, hingga lauk. Pengiriman fleksibel dan siap pesanan mendesak.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Kang Sayoer",
    locale: "id_ID",
    url: "/",
    title: "Kang Sayoer - Semua Kebutuhan FnB, Satu Mitra",
    description:
      "Sayur, buah, rempah, dan bahan baku FnB segar untuk bisnis kuliner di Medan.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${jakartaSans.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
