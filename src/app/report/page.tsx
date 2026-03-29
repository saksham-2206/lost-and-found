'use client';

import { createItem } from '../actions/item';
import { useState, useRef, useEffect } from 'react';
import { ImagePlus, XCircle, Building2, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';

const BASE_LOCATIONS = [
  { id: 'AB-01', label: 'AB-01 (Academic Block 1)', subType: 'classroom_library' },
  { id: 'AB-02', label: 'AB-02 (Academic Block 2)', subType: 'classroom_library' },
  { id: 'SPECIAL', label: 'Special Block', subType: 'options', options: ['Bistro', 'Mayuri', 'AB Dakshin', 'Gym', 'Saloon', 'Other'] },
  { id: 'COMMERCIAL', label: 'Dining / Shopping Areas', subType: 'options', options: ['Mayuri', 'Safalmart', 'UB'] },
  { id: 'LC', label: 'LC (Learning Center)', subType: 'manual_room' },
  { id: 'AR', label: 'AR (Administrative)', subType: 'manual_room' },
  { id: 'BOYS_HOSTEL', label: 'Boys Hostel', subType: 'range', range: [1, 8] },
  { id: 'GIRLS_HOSTEL', label: 'Girls Hostel', subType: 'range', range: [1, 2] },
  { id: 'OTHER', label: 'Other Campus Area', subType: 'manual' }
];

export default function ReportPage() {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  // Location selection states
  const [baseLoc, setBaseLoc] = useState<string>('');
  const [subOption, setSubOption] = useState<string>('');
  const [manualInput, setManualInput] = useState<string>('');
  const [finalLocation, setFinalLocation] = useState<string>('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const selected = BASE_LOCATIONS.find(l => l.id === baseLoc);
    if (!selected) {
      setFinalLocation('');
      return;
    }

    let result = selected.label.split(' (')[0]; // Clean label
    if (selected.subType === 'classroom_library') {
      if (subOption === 'Library') result += ' - Library';
      else if (manualInput) {
        const prefix = baseLoc === 'AB-01' ? 'ab-' : 'ab2-';
        result += ` - ${prefix}${manualInput}`;
      }
    } else if (selected.subType === 'options') {
      if (subOption === 'Other' && manualInput) result += ` - ${manualInput}`;
      else if (subOption) result += ` - ${subOption}`;
    } else if (selected.subType === 'manual_room' || selected.subType === 'manual') {
      if (manualInput) result += ` - ${manualInput}`;
    } else if (selected.subType === 'range') {
      if (subOption) result += ` - Block ${subOption}`;
    }
    
    setFinalLocation(result);
  }, [baseLoc, subOption, manualInput]);

  async function handleSubmit(formData: FormData) {
    if (!finalLocation) {
      setError("Please specify a location.");
      return;
    }
    setError("");
    formData.set('location', finalLocation);
    const res = await createItem(formData);
    if (res?.error) setError(res.error);
    else setSuccess(true);
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError("File exceeds 10MB limit!");
        return;
      }
      setError("");
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }

  if (success) {
    return (
      <div style={{ maxWidth: '500px', margin: '8rem auto', textAlign: 'center' }} className="glass-panel animate-slide">
        <div style={{ padding: '4rem 2rem' }}>
          <div style={{ color: 'var(--success)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}><CheckCircle2 size={64} /></div>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Report Submitted!</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>Your report has been successfully posted to the campus feed. Thank you for your contribution.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button onClick={() => setSuccess(false)} className="btn-secondary">New Report</button>
            <a href="/browse" className="btn-primary">View Feed</a>
          </div>
        </div>
      </div>
    );
  }

  const selectedBase = BASE_LOCATIONS.find(l => l.id === baseLoc);

  return (
    <div style={{ maxWidth: '650px', margin: '4rem auto', padding: '3rem' }} className="glass-panel animate-slide">
      <h2 style={{ fontSize: '2.25rem', fontWeight: 900, marginBottom: '0.75rem', textAlign: 'center', letterSpacing: '-0.02em' }}>Post a Report</h2>
      <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '3rem', fontSize: '1.1rem' }}>Precision matters. Help us return found items to their rightful owners.</p>
      
      {error && (
        <div style={{ color: 'var(--error)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', background: 'rgba(255, 59, 48, 0.05)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255, 59, 48, 0.1)' }}>
          <AlertCircle size={20} />
          <span style={{ fontWeight: 600 }}>{error}</span>
        </div>
      )}
      
      <form action={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Status Toggle */}
        <div style={{ display: 'flex', gap: '1rem', background: 'rgba(0,0,0,0.03)', padding: '6px', borderRadius: '60px' }}>
          <label style={{ flex: 1, position: 'relative', cursor: 'pointer' }}>
            <input type="radio" name="status" value="LOST" defaultChecked style={{ position: 'absolute', opacity: 0 }} />
            <div className="status-tab" style={{ padding: '0.9rem', borderRadius: '50px', textAlign: 'center', fontWeight: 700, transition: '0.3s' }}>I Lost Something</div>
          </label>
          <label style={{ flex: 1, position: 'relative', cursor: 'pointer' }}>
            <input type="radio" name="status" value="FOUND" style={{ position: 'absolute', opacity: 0 }} />
            <div className="status-tab" style={{ padding: '0.9rem', borderRadius: '50px', textAlign: 'center', fontWeight: 700, transition: '0.3s' }}>I Found Something</div>
          </label>
        </div>

        <style jsx>{`
          .status-tab { background: transparent; color: var(--text-secondary); }
          input:checked + .status-tab { background: white; color: var(--vit-blue); shadow: var(--shadow-sm); }
          @media (prefers-color-scheme: dark) {
            input:checked + .status-tab { background: var(--vit-blue); color: white; }
          }
        `}</style>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <label style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             What happened?
          </label>
          <input type="text" name="title" placeholder="Item Name (e.g. Silver AirPods Case)" className="input-field" required />
          <select name="category" className="input-field" required defaultValue="">
            <option value="" disabled>Select Item Category</option>
            <option value="Electronics">Electronics & Gadgets</option>
            <option value="Books">Books & Academic Supplies</option>
            <option value="ID/Wallet">Identification & Wallets</option>
            <option value="Clothing">Clothing & Personal Accessories</option>
            <option value="Other">Miscellaneous</option>
          </select>
          <textarea name="description" placeholder="Description: Unique identifiers, marks, brand, or specific contents..." className="input-field" rows={4} required></textarea>
        </div>
        
        <div style={{ padding: '2rem', border: '1px solid var(--border-color)', borderRadius: '20px', background: 'rgba(0, 112, 227, 0.02)' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem', fontWeight: 800, fontSize: '0.95rem', color: 'var(--vit-blue)' }}>
            <Building2 size={20} /> Exact Campus Location
          </label>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <select 
              className="input-field" 
              value={baseLoc} 
              onChange={(e) => { setBaseLoc(e.target.value); setSubOption(''); setManualInput(''); }}
              required
            >
              <option value="" disabled>Where was it last seen?</option>
              {BASE_LOCATIONS.map(l => <option key={l.id} value={l.id}>{l.label}</option>)}
            </select>

            {selectedBase?.subType === 'classroom_library' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.25rem', background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button type="button" onClick={() => { setSubOption('Manual'); setManualInput(''); }} style={{ flex: 1, padding: '0.7rem', borderRadius: '10px', border: 'none', background: subOption !== 'Library' ? 'var(--vit-blue)' : 'var(--accent-blue)', color: subOption !== 'Library' ? 'white' : 'var(--vit-blue)', fontWeight: 700, cursor: 'pointer', transition: '0.2s' }}>Classroom</button>
                  <button type="button" onClick={() => { setSubOption('Library'); setManualInput(''); }} style={{ flex: 1, padding: '0.7rem', borderRadius: '10px', border: 'none', background: subOption === 'Library' ? 'var(--vit-blue)' : 'var(--accent-blue)', color: subOption === 'Library' ? 'white' : 'var(--vit-blue)', fontWeight: 700, cursor: 'pointer', transition: '0.2s' }}>Library</button>
                </div>
                {subOption !== 'Library' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', animation: 'fadeIn 0.3s ease-out' }}>
                    <span style={{ fontWeight: 800, color: 'var(--text-secondary)', fontSize: '1.1rem' }}>{baseLoc === 'AB-01' ? 'ab-' : 'ab2-'}</span>
                    <input 
                      type="number" 
                      placeholder="Room No. (e.g. 202)" 
                      className="input-field" 
                      style={{ margin: 0, fontWeight: 700 }}
                      value={manualInput}
                      onChange={(e) => setManualInput(e.target.value)}
                    />
                  </div>
                )}
              </div>
            )}

            {selectedBase?.subType === 'options' && (
              <select className="input-field" value={subOption} onChange={(e) => setSubOption(e.target.value)} required>
                <option value="" disabled>Specific Area / Wing</option>
                {selectedBase.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            )}

            {(selectedBase?.subType === 'manual_room' || selectedBase?.subType === 'manual' || (selectedBase?.subType === 'options' && subOption === 'Other')) && (
              <input 
                type="text" 
                placeholder={selectedBase.subType === 'manual_room' ? "Which room? (e.g. 104)" : "Enter specific location details..."} 
                className="input-field" 
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                required
                style={{ animation: 'fadeIn 0.3s ease-out' }}
              />
            )}

            {selectedBase?.subType === 'range' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem' }}>
                {Array.from({ length: selectedBase.range![1] - selectedBase.range![0] + 1 }, (_, i) => i + selectedBase.range![0]).map(n => (
                  <button 
                    key={n} 
                    type="button" 
                    onClick={() => setSubOption(n.toString())}
                    style={{ 
                      padding: '0.75rem', 
                      borderRadius: '10px', 
                      border: '1px solid var(--border-color)', 
                      background: subOption === n.toString() ? 'var(--vit-blue)' : 'var(--card-bg)', 
                      color: subOption === n.toString() ? 'white' : 'var(--text-primary)', 
                      fontWeight: 700, 
                      cursor: 'pointer',
                      transition: '0.2s'
                    }}
                  >
                    Block {n}
                  </button>
                ))}
              </div>
            )}

            {finalLocation && (
              <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.75rem 1rem', background: 'rgba(52, 199, 89, 0.08)', borderRadius: '10px', border: '1px solid rgba(52, 199, 89, 0.15)' }}>
                <CheckCircle2 size={16} color="var(--success)" />
                <span style={{ fontSize: '0.85rem', color: 'var(--success)', fontWeight: 800 }}>Confirming: {finalLocation}</span>
              </div>
            )}
          </div>
        </div>

        {/* Custom Image Uploader */}
        <div style={{ position: 'relative' }}>
          <div style={{ border: '2px dashed var(--border-color)', borderRadius: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: imagePreview ? '0' : '3rem', transition: '0.3s', cursor: 'pointer' }}>
            {imagePreview ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imagePreview} alt="Preview" style={{ width: '100%', maxHeight: '400px', objectFit: 'contain', background: '#000' }} />
                <button 
                  type="button" 
                  onClick={() => { setImagePreview(null); if (fileInputRef.current) fileInputRef.current.value = ''; }}
                  style={{ position: 'absolute', top: 15, right: 15, background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '50%', color: 'white', cursor: 'pointer', padding: '8px', display: 'flex', backdropFilter: 'blur(10px)' }}>
                  <XCircle size={22} />
                </button>
              </>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto', color: 'var(--vit-blue)' }}>
                  <ImagePlus size={32} />
                </div>
                <p style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.25rem' }}>Add Item Photo</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>High-quality images help in 80% faster recovery.</p>
              </div>
            )}
            <input type="file" name="image" accept="image/*" onChange={handleImageChange} ref={fileInputRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }} />
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ padding: '1.4rem', fontSize: '1.1rem', marginTop: '1rem' }}>
          Publish Campus Report
        </button>
      </form>
    </div>
  );
}


