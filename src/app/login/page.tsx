'use client';

import { useState } from 'react';
import { login, register } from '../actions/auth';
import { User, Mail, Lock, ArrowRight, UserPlus, LogIn, AlertCircle, Phone } from 'lucide-react';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError('');
    const action = isLogin ? login : register;
    const res = await action(formData);
    if (res?.error) setError(res.error);
    setLoading(false);
  }

  return (
    <div style={{ maxWidth: '450px', margin: '6rem auto', padding: '3rem' }} className="glass-panel animate-slide">
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto', color: 'var(--vit-blue)' }}>
          {isLogin ? <LogIn size={32} /> : <UserPlus size={32} />}
        </div>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>{isLogin ? 'Access your campus portal' : 'Join the official VITB network'}</p>
      </div>
      
      {error && (
        <div style={{ color: 'var(--error)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', background: 'rgba(255, 59, 48, 0.05)', padding: '0.75rem', borderRadius: '10px', fontSize: '0.9rem', border: '1px solid rgba(255, 59, 48, 0.1)' }}>
          <AlertCircle size={18} />
          <span style={{ fontWeight: 600 }}>{error}</span>
        </div>
      )}
      
      <form action={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {!isLogin && (
          <>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}><User size={18} /></div>
              <input type="text" name="name" placeholder="Full name" className="input-field" style={{ paddingLeft: '3rem' }} required />
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}><Phone size={18} /></div>
              <input type="tel" name="phone" placeholder="Phone Number (Optional)" className="input-field" style={{ paddingLeft: '3rem' }} />
            </div>
          </>
        )}
        
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}><Mail size={18} /></div>
          <input 
            type="email" 
            name="email" 
            placeholder="University Email (@vitbhopal.ac.in)" 
            className="input-field" 
            style={{ paddingLeft: '3rem' }} 
            required 
            pattern=".*@vitbhopal\.ac\.in$"
            title="Please use your official VIT Bhopal email address."
          />
        </div>
        
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}><Lock size={18} /></div>
          <input type="password" name="password" placeholder="Password" className="input-field" style={{ paddingLeft: '3rem' }} required />
        </div>
        
        <button 
          type="submit" 
          disabled={loading}
          className="btn-primary" 
          style={{ marginTop: '1rem', padding: '1.2rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
        >
          {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')} <ArrowRight size={20} />
        </button>
      </form>
      
      <div style={{ textAlign: 'center', marginTop: '2.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => { setIsLogin(!isLogin); setError(''); }} style={{ background: 'none', border: 'none', color: 'var(--vit-blue)', fontWeight: 800, cursor: 'pointer', transition: '0.2s' }}>
            {isLogin ? 'Sign up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}
