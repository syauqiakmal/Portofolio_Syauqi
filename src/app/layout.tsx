import type { Metadata } from "next";
import { asset } from "./lib/asset";
import { LanguageProvider } from "./lib/i18n";
import { Geist, Geist_Mono, Anton, Instrument_Serif, Space_Grotesk } from "next/font/google";
import "./globals.css";


const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const serif = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-serif" });
const heading = Space_Grotesk({ subsets: ["latin"], variable: "--font-heading" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://portofolio-syauqi.vercel.app"),
  title: "Syauqi Akmal Deffansyah | IT Support & Fullstack Developer",
  description:
    "Portfolio of Syauqi Akmal Deffansyah: IT Support & Maintenance Engineer for treasury systems (OPICS) and Fullstack Developer (React, Next.js, Java Spring Boot, PostgreSQL).",
  keywords: ["Syauqi Akmal Deffansyah", "IT Support", "OPICS", "Fullstack Developer", "React", "Next.js", "Portfolio"],
  authors: [{ name: "Syauqi Akmal Deffansyah" }],
  openGraph: {
    title: "Syauqi Akmal Deffansyah | IT Support & Fullstack Developer",
    description: "IT Support & Maintenance Engineer (OPICS) and Fullstack Developer. Projects, skills, and CV.",
    type: "website",
    images: [asset("/foto.png")],
  },
  icons: asset("/foto.png"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) 
{
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${display.variable} ${serif.variable} ${heading.variable} antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
    
  );
}
