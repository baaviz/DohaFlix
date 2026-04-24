import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { AppHeader } from "@/components/layout/AppHeader";
import { BottomNav } from "@/components/layout/BottomNav";
import { FirstLaunchModal } from "@/components/layout/FirstLaunchModal";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dohaflix — Movie Discovery",
  description: "Discover trending, popular, top rated, and upcoming movies. Your premium movie companion.",
  keywords: ["movies", "movie discovery", "trending movies", "TMDB", "film", "cinema"],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Dohaflix",
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0a0a14",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="min-h-[100dvh] flex flex-col bg-background text-foreground overscroll-none selection:bg-primary/30">
        <FirstLaunchModal />
        <AppHeader />
        <main className="flex-1 pb-20 w-full max-w-[100vw] sm:max-w-5xl mx-auto flex flex-col min-h-0 relative">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
