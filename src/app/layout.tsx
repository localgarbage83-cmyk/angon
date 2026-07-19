import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'আঙন — Amar Angon',
  description:
    "A personal archive of Bengal's intangible cultural heritage: eco-tourism, traditional recipes, folk music, and artist archives.",
  keywords: [
    'Bengal heritage',
    'folk music',
    'Lalon Fokir',
    'eco tourism',
    'Baul',
    'Bangladesh',
    'West Bengal',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
