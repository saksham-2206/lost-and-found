import { prisma } from '@/lib/prisma';
import { MapPin, Calendar, Mail, Plus, Search, Phone } from 'lucide-react';

import Link from 'next/link';
import SearchFilters from '@/components/SearchFilters';

import { Item, User as PrismaUser, Prisma } from '@prisma/client';

type PopulatedItem = Item & { user: PrismaUser };

export default async function BrowsePage({ searchParams }: { searchParams: { query?: string; category?: string; status?: string } }) {
  const query = searchParams?.query || '';
  const category = searchParams?.category || '';
  const status = searchParams?.status || '';

  const whereClause: Prisma.ItemWhereInput = {};
  if (query) {
    whereClause.OR = [
      { title: { contains: query } },
      { description: { contains: query } }
    ];
  }
  if (category) whereClause.category = category;
  if (status) whereClause.status = status;

  const items = await prisma.item.findMany({
    where: Object.keys(whereClause).length > 0 ? whereClause : undefined,
    orderBy: { date: 'desc' },
    include: { user: true }
  }) as PopulatedItem[];

  return (
    <div style={{ maxWidth: '1200px', margin: '2rem auto', padding: '0 2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '2rem' }}>
        <div>
          <h1 className="section-title">Campus Feed</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Stay updated with recently lost and found items at VIT Bhopal.</p>
        </div>
        <Link href="/report" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={20} /> Post New Report
        </Link>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <SearchFilters />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2.5rem' }}>
        {items.length === 0 ? (
          <div className="glass-panel" style={{ gridColumn: '1 / -1', padding: '4rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <Search size={48} style={{ marginBottom: '1rem', opacity: 0.3 }} />
            <p style={{ fontSize: '1.1rem' }}>No matching reports found. Try adjusting your filters.</p>
          </div>
        ) : (
          items.map((item: PopulatedItem, index: number) => (
            <div 
              key={item.id} 
              className="glass-panel animate-slide" 
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                animationDelay: `${index * 0.1}s`,
                overflow: 'hidden',
                height: '100%'
              }}
            >
              {item.imageUrl && (
                <div style={{ width: '100%', height: '220px', position: 'relative' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.imageUrl} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
                    <span className="badge" style={{ 
                      background: item.status === 'LOST' ? 'var(--error)' : 'var(--success)', 
                      color: 'white',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                    }}>
                      {item.status}
                    </span>
                  </div>
                </div>
              )}
              
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                {!item.imageUrl && (
                  <div style={{ marginBottom: '0.5rem' }}>
                    <span className="badge" style={{ 
                      background: item.status === 'LOST' ? 'rgba(255, 59, 48, 0.1)' : 'rgba(52, 199, 89, 0.1)', 
                      color: item.status === 'LOST' ? 'var(--error)' : 'var(--success)', 
                    }}>
                      {item.status}
                    </span>
                  </div>
                )}
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.01em' }}>{item.title}</h3>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', flex: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {item.description}
                </p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem', padding: '1.25rem', background: 'rgba(0,0,0,0.02)', borderRadius: '12px', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                    <MapPin size={16} color="var(--vit-blue)" /> {item.location}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-secondary)' }}>
                    <Calendar size={16} /> {new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--vit-blue)', fontWeight: 800, fontSize: '0.7rem' }}>
                    {item.user.name[0]}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{item.user.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Verified Student</div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {item.user.phone && (
                      <a 
                        href={`tel:${item.user.phone}`}
                        className="btn-secondary" 
                        style={{ padding: '0.4rem', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        title="Contact via Phone"
                      >
                        <Phone size={16} />
                      </a>
                    )}
                    <a 
                      href={`mailto:${item.user.email}`}
                      className="btn-secondary" 
                      style={{ padding: '0.4rem', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      title="Contact via Email"
                    >
                      <Mail size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

