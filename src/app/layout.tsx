import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-portfolio.com"),
  title: {
    default: `${PROFILE.name} — Business Intelligence Analyst & AI Engineer`,
    template: `%s — ${PROFILE.name}`,
  },
  description: PROFILE.summary,
  keywords: [
    "Business Intelligence Analyst",
    "AI Engineer",
    "Power BI Developer",
    "Data Analytics",
    "Prompt Engineer",
    "Chaitanya Yadav",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title: `${PROFILE.name} — BI Analyst & AI Engineer`,
    description: PROFILE.summary,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — BI Analyst & AI Engineer`,
    description: PROFILE.summary,
  },
};

export const viewport: Viewport = {
  themeColor: "#03040a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col noise">{children}</body>
    </html>
  );
}
