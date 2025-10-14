import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from './providers';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Live AQI Dashboard - Air Quality Index Monitoring",
  description: "Real-time air quality index monitoring for major Indian cities. Track AQI levels, trends, and get live updates.",
  keywords: "AQI, air quality, pollution, India, cities, environmental monitoring",
  authors: [{ name: "AQI Dashboard Team" }],
  openGraph: {
    title: "Live AQI Dashboard",
    description: "Real-time air quality monitoring for Indian metro cities",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-gray-50`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
