import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const aeonis = localFont({
  src: [
    {
      path: "./fonts/Aeonis-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Aeonis-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-aeonis",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NUSA — Bali Motorbike Rental | Technical Fleet & Instant Calculator",
  description:
    "Minimalist technical motorbike rental across Bali. Transparent daily & weekly rates, zone-based delivery, and direct WhatsApp booking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={aeonis.variable}>
      <body className="bg-[#2E3844] text-[#FFFFFF] font-sans antialiased selection:bg-[#000000] selection:text-[#FFFFFF]">
        {children}
      </body>
    </html>
  );
}
