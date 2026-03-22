import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import BottomNav from "@/components/BottomNav";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "صلحلي",
  description: "الموقع الاول للبحث عن المهنيين والمختصين في العراق والوطن العربي",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

// We will import a BottomNav component later and wrap children
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.className}>
      <body>
        <main id="mobile-container">
          <div style={{ flex: 1, paddingBottom: '70px', overflowY: 'auto' }}>
            {children}
          </div>
          <BottomNav />
        </main>
      </body>
    </html>
  );
}
