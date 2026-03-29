'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';

export default function SearchFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentStatus = searchParams.get('status') || '';
  const currentCategory = searchParams.get('category') || '';
  const currentQuery = searchParams.get('query') || '';

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.replace(`?${params.toString()}`);
  };

  const categories = ["Electronics", "Books", "ID/Wallet", "Clothing", "Other"];

  return (
    <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      
      {/* Search Input */}
      <div style={{ position: 'relative', width: '100%' }}>
        <Search size={20} color="var(--text-secondary)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
        <input 
          type="text" 
          placeholder="Live search ('Black watch', 'umbrella')..." 
          defaultValue={currentQuery}
          onChange={(e) => updateParam('query', e.target.value)}
          className="input-field"
          style={{ paddingLeft: '3rem', width: '100%', fontSize: '1.05rem' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
        {/* Status Toggle */}
        <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--card-bg)', padding: '0.2rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <button 
            onClick={() => updateParam('status', '')}
            style={{ padding: '0.5rem 1rem', border: 'none', background: !currentStatus ? 'var(--vit-light-blue)' : 'transparent', color: !currentStatus ? 'black' : 'var(--text-secondary)', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: '0.2s' }}>
            All
          </button>
          <button 
            onClick={() => updateParam('status', 'LOST')}
            style={{ padding: '0.5rem 1rem', border: 'none', background: currentStatus === 'LOST' ? '#ffeef0' : 'transparent', color: currentStatus === 'LOST' ? '#ff3b30' : 'var(--text-secondary)', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: '0.2s' }}>
            Lost
          </button>
          <button 
            onClick={() => updateParam('status', 'FOUND')}
            style={{ padding: '0.5rem 1rem', border: 'none', background: currentStatus === 'FOUND' ? '#e6f4ea' : 'transparent', color: currentStatus === 'FOUND' ? '#34c759' : 'var(--text-secondary)', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: '0.2s' }}>
            Found
          </button>
        </div>

        {/* Categories Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => updateParam('category', currentCategory === cat ? '' : cat)}
              style={{
                padding: '0.5rem 1rem',
                border: '1px solid var(--border-color)',
                borderRadius: '50px',
                background: currentCategory === cat ? 'var(--vit-blue)' : 'var(--card-bg)',
                color: currentCategory === cat ? 'white' : 'var(--text-primary)',
                cursor: 'pointer',
                transition: '0.2s'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
