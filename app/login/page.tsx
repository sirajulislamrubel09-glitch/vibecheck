'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [tab, setTab] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')
  const router = useRouter()

  const handleSubmit = async () => {
    if (!email || !password) { setMsg('Fill all fields!'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setMsg(tab === 'signup' ? 'Account created! 🎉' : 'Welcome back! 🔥')
    setTimeout(() => router.push('/dashboard'), 1500)
    setLoading(false)
  }

  return (
    <main style={{
      minHeight: '100vh', background: '#050508',
      fontFamily: "'Syne', sans-serif",
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '24px',
      position: 'relative', overflow: 'hidden'
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Grotesk:wght@300;400;500&display=swap" rel="stylesheet" />

      {/* BG orbs */}
      <div style={{
        position: 'fixed', width: '400px', height: '400px',
        borderRadius: '50%', top: '-100px', right: '-100px',
        background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'fixed', width: '300px', height: '300px',
        borderRadius: '50%', bottom: '-50px', left: '-50px',
        background: 'radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        input:focus {
          border-color: rgba(139,92,246,0.6) !important;
          outline: none;
          box-shadow: 0 0 0 3px rgba(139,92,246,0.1);
        }
      `}</style>

      <div style={{
        width: '100%', maxWidth: '380px',
        animation: 'fadeUp 0.6s ease forwards'
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            fontSize: '32px', fontWeight: 800,
            background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '8px'
          }}>VibeCheck✓</div>
          <p style={{
            color: 'rgba(255,255,255,0.4)', fontSize: '14px',
            fontFamily: "'Space Grotesk', sans-serif", margin: 0
          }}>
            {tab === 'login' ? 'Welcome back! 👋' : 'Join 500K players 🔥'}
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '28px', padding: '28px'
        }}>
          {/* Tabs */}
          <div style={{
            display: 'flex', background: 'rgba(255,255,255,0.04)',
            borderRadius: '14px', padding: '4px',
            marginBottom: '24px', gap: '4px'
          }}>
            {['login', 'signup'].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1, padding: '10px',
                borderRadius: '10px', border: 'none',
                background: tab === t
                  ? 'linear-gradient(135deg, #8b5cf6, #ec4899)'
                  : 'transparent',
                color: tab === t ? 'white' : 'rgba(255,255,255,0.4)',
                fontWeight: 700, cursor: 'pointer',
                fontSize: '14px', fontFamily: 'inherit',
                transition: 'all 0.2s ease'
              }}>
                {t === 'login' ? 'Login' : 'Sign Up'}
              </button>
            ))}
          </div>

          {msg && (
            <div style={{
              padding: '12px', borderRadius: '12px',
              background: msg.includes('!') && !msg.includes('Fill')
                ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
              border: `1px solid ${msg.includes('!') && !msg.includes('Fill')
                ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`,
              color: msg.includes('!') && !msg.includes('Fill') ? '#10b981' : '#ef4444',
              fontSize: '14px', marginBottom: '16px',
              fontFamily: "'Space Grotesk', sans-serif",
              textAlign: 'center'
            }}>{msg}</div>
          )}

          <div style={{ marginBottom: '14px' }}>
            <label style={{
              display: 'block', fontSize: '12px',
              fontWeight: 700, color: 'rgba(255,255,255,0.5)',
              marginBottom: '8px', textTransform: 'uppercase',
              letterSpacing: '1px', fontFamily: "'Space Grotesk', sans-serif"
            }}>Email</label>
            <input
              type="email" placeholder="your@email.com"
              value={email} onChange={e => setEmail(e.target.value)}
              style={{
                width: '100%', padding: '14px 16px',
                borderRadius: '14px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.04)',
                color: 'white', fontSize: '15px',
                fontFamily: "'Space Grotesk', sans-serif",
                boxSizing: 'border-box',
                transition: 'all 0.2s ease'
              }} />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block', fontSize: '12px',
              fontWeight: 700, color: 'rgba(255,255,255,0.5)',
              marginBottom: '8px', textTransform: 'uppercase',
              letterSpacing: '1px', fontFamily: "'Space Grotesk', sans-serif"
            }}>Password</label>
            <input
              type="password" placeholder="••••••••"
              value={password} onChange={e => setPassword(e.target.value)}
              style={{
                width: '100%', padding: '14px 16px',
                borderRadius: '14px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.04)',
                color: 'white', fontSize: '15px',
                fontFamily: "'Space Grotesk', sans-serif",
                boxSizing: 'border-box',
                transition: 'all 0.2s ease'
              }} />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: '100%', padding: '16px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
              border: 'none', color: 'white',
              fontSize: '15px', fontWeight: 800,
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'inherit', opacity: loading ? 0.7 : 1,
              transition: 'all 0.2s ease'
            }}>
            {loading ? '...' : tab === 'login' ? '🔥 Login' : '🚀 Create Account'}
          </button>

          <p style={{
            textAlign: 'center', marginTop: '16px',
            fontSize: '13px', color: 'rgba(255,255,255,0.3)',
            fontFamily: "'Space Grotesk', sans-serif"
          }}>
            Or{' '}
            <span
              onClick={() => router.push('/quiz')}
              style={{ color: '#a78bfa', cursor: 'pointer' }}>
              play without account
            </span>
          </p>
        </div>
      </div>
    </main>
  )
}
