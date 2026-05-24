import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PwaRegister } from "@/components/system/PwaRegister";

export const metadata: Metadata = {
  title: "LengkaraCode",
  description: "Client portal for website, web admin, design, video, and digital assets.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#5B5FEF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <PwaRegister />
        {children}
      </body>
    </html>
  );
}
