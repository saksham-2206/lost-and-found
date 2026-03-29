'use client';

import { useState, useEffect } from 'react';
import { verifyOtp, resendOtp } from '../actions/auth';
import { ShieldCheck, Mail, ArrowRight, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function VerifyOtpPage() {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError('');
    const res = await verifyOtp(formData);
    if (res?.error) setError(res.error);
    setLoading(false);
  }

  async function handleResend() {
    setResending(true);
    setError('');
    setSuccess('');
    const res = await resendOtp();
    if (res?.error) setError(res.error);
    else {
      setSuccess('A new code has been sent to your email.');
      setCountdown(60); // 1 minute cooldown
    }
    setResending(false);
  }

  return (
    <div style={{ maxWidth: '450px', margin: '6rem auto', padding: '3rem' }} className="glass-panel animate-slide">
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto', color: 'var(--vit-blue)' }}>
          <Mail size={32} />
        </div>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>Verify your email</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>We've sent a 6-digit verification code to your university email.</p>
      </div>

      {error && (
        <div style={{ color: 'var(--error)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', background: 'rgba(255, 59, 48, 0.05)', padding: '0.75rem', borderRadius: '10px', fontSize: '0.9rem', border: '1px solid rgba(255, 59, 48, 0.1)' }}>
          <AlertCircle size={18} />
          <span style={{ fontWeight: 600 }}>{error}</span>
        </div>
      )}

      {success && (
        <div style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', background: 'rgba(52, 199, 89, 0.05)', padding: '0.75rem', borderRadius: '10px', fontSize: '0.9rem', border: '1px solid rgba(52, 199, 89, 0.1)' }}>
          <CheckCircle2 size={18} />
          <span style={{ fontWeight: 600 }}>{success}</span>
        </div>
      )}

      <form action={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Verification Code
          </label>
          <input 
            type="text" 
            name="otp" 
            placeholder="000000" 
            maxLength={6}
            required 
            className="input-field" 
            style={{ 
              textAlign: 'center', 
              fontSize: '2rem', 
              fontWeight: 900, 
              letterSpacing: '0.3em',
              padding: '1rem'
            }} 
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="btn-primary" 
          style={{ padding: '1.2rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
        >
          {loading ? 'Verifying...' : 'Verify Account'} <ArrowRight size={20} />
        </button>
      </form>

      <div style={{ marginTop: '2.5rem', textAlign: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>Didn't receive the code?</p>
        <button 
          onClick={handleResend}
          disabled={resending || countdown > 0}
          style={{ 
            background: 'none', 
            border: 'none', 
            color: countdown > 0 ? 'var(--text-secondary)' : 'var(--vit-blue)', 
            fontWeight: 700, 
            cursor: countdown > 0 ? 'default' : 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: '0.2s'
          }}
        >
          <RefreshCw size={16} className={resending ? 'animate-spin' : ''} />
          {countdown > 0 ? `Resend in ${countdown}s` : 'Resend Code'}
        </button>
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
}
