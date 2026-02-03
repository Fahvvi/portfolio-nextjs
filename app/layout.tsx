import type { Metadata } from "next";
import { Inter, VT323 } from "next/font/google"; 
import "./globals.css";

// Setup Font Retro
const vt323 = VT323({ 
  weight: '400',
  subsets: ['latin'],
  variable: '--font-vt323',
});

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Portfolio Fahmi",
  description: "Web Dev & Editor Video",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // HAPUS komentar di baris ini, pastikan strukturnya bersih:
    <html lang="en" className={`${vt323.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}