import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import Navbar from '../components/Navbar';

const outfit = Outfit({ 
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VITB Lost & Found | Official Platform',
  description: 'The secure and professional lost and found platform for VIT Bhopal University.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.className}>
      <body>
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1, background: 'radial-gradient(circle at 0% 0%, rgba(0, 112, 227, 0.03) 0%, transparent 50%), radial-gradient(circle at 100% 100%, rgba(90, 200, 250, 0.03) 0%, transparent 50%)' }} />
        <Navbar />
        <main>{children}</main>
        <footer style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem', borderTop: '1px solid var(--border-color)', marginTop: '4rem' }}>
          <p>© {new Date().getFullYear()} VIT Bhopal University - Lost & Found Portal</p>
          <p style={{ marginTop: '0.5rem' }}>Empowering campus integrity and student support.</p>
        </footer>
      </body>
    </html>
  );
}

