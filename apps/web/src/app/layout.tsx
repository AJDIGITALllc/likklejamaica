import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/styles/theme.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Likkle Jamaica - Authentic Jamaican Deals & Experiences",
  description: "Discover authentic Jamaican deals on food, culture, and experiences across Jamaica and diaspora hubs. Your marketplace for the best of Jamaica.",
  icons: {
    icon: [
      { url: '/images/logo.png', sizes: 'any' },
      { url: '/favicon.ico', sizes: 'any' }
    ],
    apple: '/images/logo.png',
  },
  openGraph: {
    title: "Likkle Jamaica - Authentic Jamaican Deals",
    description: "Discover authentic Jamaican deals on food, culture, and experiences",
    images: ['/images/logo.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
