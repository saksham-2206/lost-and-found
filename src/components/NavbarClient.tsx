'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, PlusCircle, User, Activity, LogOut, ShieldAlert } from 'lucide-react';
import { useState, useEffect } from 'react';
import { logout } from '@/app/actions/auth';

interface NavbarClientProps {
  isLoggedIn: boolean;
  isAdmin: boolean;
  userName: string | null;
}

export default function NavbarClient({ isLoggedIn, isAdmin, userName }: NavbarClientProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navContainerStyle: React.CSSProperties = {
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    height: scrolled ? '72px' : '96px',
    backgroundColor: scrolled ? 'var(--glass-bg)' : 'transparent',
    backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
    WebkitBackdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
    borderBottom: scrolled ? '1px solid var(--border-color)' : 'none',
    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    display: 'flex',
    alignItems: 'center',
  };

  return (
    <header style={navContainerStyle}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', textDecoration: 'none', transition: '0.3s' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, var(--vit-blue) 0%, #003CC5 100%)', 
            color: 'white', 
            padding: '8px', 
            borderRadius: '12px', 
            boxShadow: '0 4px 12px rgba(0, 112, 227, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Activity size={24} />
          </div>
          <span style={{ 
            fontSize: '1.25rem', 
            fontWeight: 900, 
            letterSpacing: '-0.03em', 
            color: 'var(--text-primary)',
            background: 'linear-gradient(135deg, var(--text-primary) 50%, var(--vit-blue) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            VITB Lost & Found
          </span>
        </Link>
        
        <nav style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          <Link href="/browse" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            fontWeight: 600, 
            color: pathname === '/browse' ? 'var(--vit-blue)' : 'var(--text-secondary)',
            transition: '0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            textDecoration: 'none'
          }}>
            <Search size={18} /> Browse
          </Link>
          <Link href="/report" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            fontWeight: 600, 
            color: pathname === '/report' ? 'var(--vit-blue)' : 'var(--text-secondary)',
            transition: '0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            textDecoration: 'none'
          }}>
            <PlusCircle size={18} /> Report
          </Link>
          
          <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-color)', margin: '0 0.5rem' }} />
          
          {isLoggedIn ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 600 }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--vit-blue)' }}>
                  <User size={16} />
                </div>
                <span>{userName?.split(' ')[0]}</span>
              </div>
              
              {isAdmin && (
                <Link href="/admin" style={{ color: 'var(--error)', textDecoration: 'none' }}>
                  <ShieldAlert size={20} />
                </Link>
              )}

              <button 
                onClick={() => logout()}
                className="btn-secondary" 
                style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', border: 'none' }}
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn-primary" style={{ padding: '0.6rem 1.6rem', fontSize: '0.9rem' }}>
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
