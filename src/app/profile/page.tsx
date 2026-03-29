import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { MapPin, Calendar, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { deleteItem } from '../actions/item';
import { Item, User as PrismaUser } from '@prisma/client';

type PopulatedItem = Item & { user: PrismaUser };

export default async function ProfilePage() {
  const userId = cookies().get('userId')?.value;

  if (!userId) {
    redirect('/login');
  }

  const userItems = await prisma.item.findMany({
    where: { userId },
    orderBy: { date: 'desc' },
    include: { user: true }
  }) as PopulatedItem[];

  return (
    <div style={{ maxWidth: '1000px', margin: '4rem auto', padding: '0 2rem' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>My Submissions</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage the items you have reported on the platform.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {userItems.length === 0 ? (
          <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', gridColumn: '1 / -1' }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>You haven&apos;t reported any items yet.</p>
            <Link href="/report" className="btn-primary">
              Report an Item
            </Link>
          </div>
        ) : (
          userItems.map((item) => (
            <div key={item.id} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', animation: 'fadeIn 0.5s ease-out', overflow: 'hidden' }}>
              
              {item.imageUrl && (
                <div style={{ width: '100%', height: '200px', backgroundColor: '#e2e8f0', backgroundImage: `url(${item.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
              )}
              
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span style={{ 
                    background: item.status === 'LOST' ? '#ffeef0' : '#e6f4ea', 
                    color: item.status === 'LOST' ? '#ff3b30' : '#34c759', 
                    padding: '4px 12px', 
                    borderRadius: '20px', 
                    fontSize: '0.8rem', 
                    fontWeight: 800 
                  }}>
                    {item.status}
                  </span>
                  
                  <form action={async () => {
                    'use server';
                    await deleteItem(item.id);
                  }}>
                    <button type="submit" style={{ background: 'none', border: 'none', color: '#ff3b30', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                      <Trash2 size={18} />
                    </button>
                  </form>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>{item.title}</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 'auto' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={16} color="var(--vit-light-blue)" /> {item.location}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={16} color="var(--vit-light-blue)" /> {new Date(item.date).toLocaleDateString()}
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
