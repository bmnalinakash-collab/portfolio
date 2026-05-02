import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono, Share_Tech_Mono, Rajdhani } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import CustomCursor from "./components/CustomCursor";
import AppLogic from "./components/AppLogic";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-space-grotesk" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });
const shareTechMono = Share_Tech_Mono({ subsets: ["latin"], weight: "400", variable: "--font-share-tech-mono" });
const rajdhani = Rajdhani({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-rajdhani" });

export const metadata: Metadata = {
  title: "Nalin Akash — UX Designer",
  description: "Crafting modern digital experiences and interaction design.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${shareTechMono.variable} ${rajdhani.variable}`} data-theme="dark">
      <body className="bg-bg-primary text-text-primary font-sans antialiased overflow-x-hidden loading selection:bg-accent-purple/30 no-scrollbar">
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
        <AppLogic />
      </body>
    </html>
  );
}