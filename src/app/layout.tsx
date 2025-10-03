import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "MelodyWave 🎶",
  description: "Music & podcast showcase — MelodyWave",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-melody-50 to-white text-gray-900 antialiased">
        <header className="sticky top-0 z-50 bg-white/60 backdrop-blur-md shadow">
          <nav className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center text-white font-bold">MW</div>
              <span className="font-semibold">MelodyWave</span>
            </div>

            <ul className="flex gap-6 text-sm font-medium">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/albums">Albums</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
        </header>

        <main>{children}</main>

        <footer className="mt-12 py-8 text-center text-gray-500">
          <div className="max-w-6xl mx-auto px-6">© {new Date().getFullYear()} MelodyWave — feel the beat.</div>
        </footer>
      </body>
    </html>
  );
}
