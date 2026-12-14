import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const plusJakartaSans = localFont({
  src: [
    {
      path: "../../public/fonts/plus-jakarta-sans-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/plus-jakarta-sans-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/plus-jakarta-sans-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/plus-jakarta-sans-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/plus-jakarta-sans-800.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Beswin Joe — Roblox Developer & Game Analyst",
  description:
    "Portfolio of Beswin Joe (beswinjee) — B.Tech student in Artificial Intelligence and Data Science focused on Roblox data analytics and development.",
  keywords: [
    "Beswin Joe",
    "beswinjee",
    "Roblox Developer",
    "Roblox Game Analyst",
    "Luau Scripting",
    "Roblox Studio",
    "Roblox Data Analytics",
    "Bug Reporting",
  ],
  authors: [{ name: "Beswin Joe", url: "https://beswinjoe.me/roblox" }],
  openGraph: {
    title: "Beswin Joe — Roblox Developer & Game Analyst",
    description:
      "I analyze player experience, script gameplay in Luau, and model 3D assets for Roblox.",
    type: "website",
    locale: "en_US",
    siteName: "Beswin Joe Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Beswin Joe — Roblox Developer & Game Analyst",
    description:
      "B.Tech student in Artificial Intelligence and Data Science focused on Roblox data analytics and development.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2" },
      { url: "/icon.png?v=2", type: "image/png" },
      { url: "/logo.png?v=2", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/apple-icon.png?v=2",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth bg-white text-slate-900 ${plusJakartaSans.variable} ${plusJakartaSans.className}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
        <link rel="icon" type="image/png" href="/icon.png?v=2" />
        <link rel="apple-touch-icon" href="/apple-icon.png?v=2" />
      </head>
      <body
        className={`min-h-screen bg-white text-slate-900 antialiased selection:bg-rose-500 selection:text-white ${plusJakartaSans.className}`}
      >
        {children}
      </body>
    </html>
  );
}
