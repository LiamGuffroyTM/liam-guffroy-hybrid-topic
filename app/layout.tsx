import type { Metadata } from 'next';
import './globals.css';
import { Nav } from '@/components/Nav';

export const metadata: Metadata = {
  title: 'Anime.js Tutorial — Hybrid Topics',
  description: 'Leer animaties maken met Anime.js v4 in Next.js App Router',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body>
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
