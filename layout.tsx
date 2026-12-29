import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "درع المجتمع | Community Shield",
  description: "منصة درع المجتمع للتوعية والإرشاد والدعم المجتمعي."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
