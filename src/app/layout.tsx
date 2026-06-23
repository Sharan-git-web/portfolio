import type { Metadata } from "next";
import { Geist, Geist_Mono, Bebas_Neue } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/ui/SmoothScrolling";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Valurouthu Sharan | AI Engineer & Full-Stack Developer",
  description: "Portfolio of Valurouthu Sharan, specializing in building AI systems, full-stack applications, and scalable products.",
  keywords: ["Valurouthu Sharan", "Software Engineer", "AI Developer", "Full Stack Developer", "React", "Next.js"],
  authors: [{ name: "Valurouthu Sharan" }],
  creator: "Valurouthu Sharan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://valurouthu-sharan.com",
    title: "Valurouthu Sharan | AI Engineer",
    description: "Building AI systems, full-stack applications, and products that solve real-world problems.",
    siteName: "Valurouthu Sharan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Valurouthu Sharan | AI Engineer",
    description: "Building AI systems, full-stack applications, and products that solve real-world problems.",
    creator: "@sharan",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} h-full antialiased bg-black text-white`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <SmoothScrolling>{children}</SmoothScrolling>
      </body>
    </html>
  );
}
