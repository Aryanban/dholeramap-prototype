import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "DholeraMap UI showcase",
  description: "Interface preview of DholeraMap. The live product is at dholeramap.com.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <header className="nav">
          <div className="wrap">
            <Link href="/" className="logo">
              <span className="logo-mark" aria-hidden /> DholeraMap
            </Link>
            <nav className="nav-links">
              <Link href="/plot/alpha-12">Sample report</Link>
              <Link href="/pricing">Pricing</Link>
            </nav>
            <a className="btn btn-primary nav-cta" href="https://dholeramap.com" target="_blank" rel="noreferrer">
              Open the live app
            </a>
          </div>
        </header>
        <main>{children}</main>
        <footer className="foot">
          <div className="wrap">
            Showcase on made-up demo data. No real land records or maps are included. © 2026 Aryan Bansal. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
