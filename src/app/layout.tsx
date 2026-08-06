import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Big Sad Detector | Student Mental Health Assessment",
  description: "Advanced machine learning tool to detect student stress and depression levels based on lifestyle and academic data.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "The Big Sad Detector",
    description: "Advanced student mental health assessment tool.",
    images: [
      {
        url: "/favicon.ico", // Using favicon as fallback, but a dedicated OG image is better
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
