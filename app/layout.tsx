import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'MB Research Valuation | Real Estate Intelligence Platform',
  description: 'Independent real estate valuation and research across India. Data-driven recommendations for institutional investors, banks, and developers.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#F8F9FB] text-[#1F2937]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
