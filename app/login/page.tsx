'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Login() {
  const [tab, setTab] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState({ text: '', type: '' })
  const router = useRouter()

  const handleSubmit = async () => {
    if (!email || !password) { setMsg({ text: 'Please fill all fields!', type: 'error' }); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setMsg({ text: tab === 'login' ? 'Welcome back! 🔥' : 'Account created! 🎉', type: 'success' })
    setTimeout(() => router.push('/dashboard'), 1500)
  }

  return (
    <main style={{
      minHeight: '100vh', background: 'var(--bg)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '24px', position: 'relative', overflow: 'hidden'
    }}>

      {/* BG Orbs */}
      <div style={{ position: 'fixed', width: '500px', height: '500px', borderRadius: '50%', top: '-200px', right: '-150px', background: 'radial-gradient(circle, rgba(124,92,252,0.12) 0%, transparent 65%)', pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', width: '400px', height: '400px', borderRadius: '50%', bottom: '-150px', left: '-100px', background: 'radial-gradient(circle, rgba(240,64,160,0.1) 0%, transparent 65%)', pointerEvents: 'none' }} />

      <div className="fade-up" style={{ width: '100%', maxWidth: '380px', position: 'relative', zIndex: 10 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            fontSize: '36px', fontWeight: 800,
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(135deg, #7c5cfc, #f040a0)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            marginBottom: '6px'
          }}>VibeCheck✓</div>
          <p style={{ color: 'var(--gray3)', fontSize: '14px' }}>
            {tab === 'login' ? 'Welcome back! 👋' : 'Join 500K+ players 🔥'}
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'var(--bg2)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 'var(--radius-xl)', padding: '28px'
        }}>

          {/* Tabs */}
          <div style={{
            display: 'flex', background: 'rgba(255,255,255,0.04)',
            borderRadius: 'var(--radius-md)', padding: '4px',
            marginBottom: '24px', gap: '4px'
          }}>
            {['login', 'signup'].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1, padding: '11px',
                borderRadius: 'calc(var(--radius-md) - 4px)',
                border: 'none', fontFamily: 'var(--font-display)',
                fontWeight: 700, fontSize: '14px', cursor: 'pointer',
                transition: 'all 0.25s ease',
                background: tab === t ? 'linear-gradient(135deg, #7c5cfc, #f040a0)' : 'transparent',
                color: tab === t ? 'white' : 'var(--gray3)',
              }}>
                {t === 'login' ? 'Login' : 'Sign Up'}
              </button>
            ))}
          </div>

          {/* Message */}
          {msg.text && (
            <div style={{
              padding: '12px 16px', borderRadius: 'var(--radius-sm)',
              marginBottom: '16px', fontSize: '14px', textAlign: 'center',
              background: msg.type === 'success' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
              border: `1px solid ${msg.type === 'success' ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`,
              color: msg.type === 'success' ? '#10b981' : '#ef4444'
            }}>{msg.text}</div>
          )}

          {/* Fields */}
          {[
            { label: 'Email', type: 'email', val: email, set: setEmail, ph: 'your@email.com' },
            { label: 'Password', type: 'password', val: password, set: setPassword, ph: '••••••••' },
          ].map(field => (
            <div key={field.label} style={{ marginBottom: '14px' }}>
              <label style={{
                display: 'block', fontSize: '11px', fontWeight: 700,
                color: 'var(--gray3)', marginBottom: '8px',
                textTransform: 'uppercase', letterSpacing: '1.5px'
              }}>{field.label}</label>
              <input
                type={field.type} placeholder={field.ph}
                value={field.val} onChange={e => field.set(e.target.value)}
                className="input-field"
                style={{ padding: '14px 16px', borderRadius: 'var(--radius-sm)', fontSize: '15px', boxSizing: 'border-box' as any }}
              />
            </div>
          ))}

          <div style={{ marginBottom: '20px' }} />

          <button
            onClick={handleSubmit} disabled={loading}
            className="btn-primary"
            style={{
              width: '100%', padding: '16px',
              borderRadius: 'var(--radius-sm)', fontSize: '15px',
              opacity: loading ? 0.7 : 1,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
            }}>
            {loading ? (
              <span style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite', display: 'inline-block' }} />
            ) : (
              <>{tab === 'login' ? '🔥 Login' : '🚀 Create Account'}</>
            )}
          </button>

          <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: 'var(--gray3)' }}>
            Or{' '}
            <span onClick={() => router.push('/quiz')} style={{ color: '#a78bfa', cursor: 'pointer', fontWeight: 500 }}>
              play without account →
            </span>
          </p>
        </div>
      </div>
    </main>
  )
}
