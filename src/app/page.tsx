import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { ShieldCheck, Search, PlusCircle, ArrowRight, CheckCircle2, Globe, Users, Trophy } from 'lucide-react';

export default async function HomePage() {
  const itemCount = await prisma.item.count();
  const foundCount = await prisma.item.count({ where: { status: 'FOUND' } });

  return (
    <div style={{ overflow: 'hidden' }}>
      {/* Hero Section */}
      <section style={{ padding: '8rem 0 6rem 0', position: 'relative' }}>
        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div className="animate-fade" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--accent-blue)', color: 'var(--vit-blue)', padding: '8px 20px', borderRadius: '50px', fontSize: '0.9rem', fontWeight: 700, marginBottom: '2rem' }}>
            <ShieldCheck size={18} /> Empowering VIT Bhopal
          </div>
          
          <h1 className="hero-title animate-slide">
            Never lose what <span style={{ color: 'var(--vit-blue)' }}>matters</span> to you.
          </h1>
          
          <p className="animate-slide" style={{ maxWidth: '700px', margin: '0 auto 3rem auto', fontSize: '1.25rem', color: 'var(--text-secondary)', animationDelay: '0.1s' }}>
            The central hub for recovering lost items and returning found belongings securely across the VIT Bhopal campus. Connected, clean, and fast.
          </p>
          
          <div className="animate-slide" style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', animationDelay: '0.2s' }}>
            <Link href="/browse" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1.2rem 2.5rem', fontSize: '1.1rem' }}>
              <Search size={22} /> I Lost Something
            </Link>
            <Link href="/report" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1.2rem 2.5rem', fontSize: '1.1rem' }}>
              <PlusCircle size={22} /> I Found Something
            </Link>
          </div>
        </div>

        {/* Floating Decorative Elements */}
        <div style={{ position: 'absolute', top: '10%', left: '5%', opacity: 0.1, animation: 'float 6s ease-in-out infinite' }}>
          <Globe size={120} color="var(--vit-blue)" />
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
            <div className="glass-panel animate-slide" style={{ padding: '3rem 2rem', textAlign: 'center', animationDelay: '0.3s' }}>
              <div style={{ color: 'var(--vit-blue)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}><CheckCircle2 size={40} /></div>
              <h3 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '0.5rem' }}>{itemCount + 150}+</h3>
              <p style={{ fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Items Recovered</p>
            </div>
            
            <div className="glass-panel animate-slide" style={{ padding: '3rem 2rem', textAlign: 'center', animationDelay: '0.4s' }}>
              <div style={{ color: '#FF9500', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}><Users size={40} /></div>
              <h3 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '0.5rem' }}>200+</h3>
              <p style={{ fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Student Heroes</p>
            </div>

            <div className="glass-panel animate-slide" style={{ padding: '3rem 2rem', textAlign: 'center', animationDelay: '0.5s' }}>
              <div style={{ color: 'var(--vit-light-blue)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}><Trophy size={40} /></div>
              <h3 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '0.5rem' }}>{itemCount}</h3>
              <p style={{ fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Active Listings</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '8rem 0' }}>
        <div className="container">
          <div className="glass-panel" style={{ padding: '4rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Designed for Academic Excellence</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2rem' }}>
                We understand the stress of losing your notes or electronics before an exam. Our platform is built specifically for the VIT Bhopal ecosystem, ensuring your belongings find their way back to you.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 600 }}>
                  <CheckCircle2 size={20} color="var(--success)" /> Verify ownership with university email
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 600 }}>
                  <CheckCircle2 size={20} color="var(--success)" /> Precise campus location reporting
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 600 }}>
                  <CheckCircle2 size={20} color="var(--success)" /> Real-time search and smart filters
                </li>
              </ul>
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{ width: '100%', height: '400px', background: 'linear-gradient(45deg, var(--vit-blue), var(--vit-light-blue))', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) scale(1.5)', opacity: 0.2 }}>
                  <ShieldCheck size={200} color="white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
