import type { Metadata, Viewport } from "next";
import { Cinzel, Dancing_Script, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["600", "700", "900"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Para Dhamar, de Mateo",
  description: "Una carta sincera bajo las estrellas.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${outfit.variable} ${cinzel.variable} ${dancingScript.variable} h-full antialiased`}
    >
      <body className="bg-[#030712] text-slate-100 min-h-dvh relative flex flex-col justify-between overflow-x-hidden selection:bg-gold-500 selection:text-space-900">
        {children}
      </body>
    </html>
  );
}
