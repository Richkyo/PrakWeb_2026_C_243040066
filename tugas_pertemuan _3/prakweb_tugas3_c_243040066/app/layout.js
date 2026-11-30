// app/layout.js
import { Geist } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
});

export const metadata = {
  title: 'AniKatalog — Futuristic Anime Archive & Watchlist',
  description: 'Katalog anime modern dan elegan menggunakan Next.js 16 dan App Router.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#05070f] text-slate-100">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
          {children}
        </main>
        <footer className="border-t border-slate-800 bg-[#04060c] py-6 text-center text-xs tracking-wide text-slate-400">
          AniKatalog © 2026 — Tugas Terstruktur Modul 3 Praktikum Pemrograman Web
        </footer>
      </body>
    </html>
  );
}