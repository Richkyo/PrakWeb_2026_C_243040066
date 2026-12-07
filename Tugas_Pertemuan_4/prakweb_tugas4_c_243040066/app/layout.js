import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'RIKIW — Investasi UMKM',
  description: 'Platform Kurasi & Pendanaan Proyek UMKM Berbasis Next.js 16',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#090A0F] text-zinc-100 antialiased selection:bg-amber-400/20 selection:text-amber-300">
        <nav className="sticky top-0 z-20 border-b border-white/10 bg-[#090A0F]/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.85)]" />
              <span className="text-sm font-semibold tracking-[0.22em] text-white uppercase">
                RIKIW<span className="text-amber-400">.</span>UMKM
              </span>
            </Link>

            <div className="flex items-center gap-6 text-xs font-medium tracking-wider text-zinc-400 uppercase">
              <Link href="/" className="transition hover:text-white">
                Portofolio
              </Link>
              <Link href="/riset" className="transition hover:text-white">
                Riset Pasar
              </Link>
              <Link
                href="/api/umkm"
                target="_blank"
                className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-amber-300 transition hover:border-amber-400/60 hover:bg-amber-400/20"
              >
                API
              </Link>
            </div>
          </div>
        </nav>

        <main className="mx-auto max-w-5xl px-6 py-9">{children}</main>
      </body>
    </html>
  );
}