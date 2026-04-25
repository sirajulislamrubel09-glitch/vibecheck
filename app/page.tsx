'use client'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function Home() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setCount(c => c < 847293 ? c + 3471 : 847293)
    }, 30)
    return () => clearInterval(interval)
  }, [])

  const categories = [
    { emoji: '🔥', label: 'Rizz Check', plays: '2.1M', color: 'rgba(255,100,50,0.15)', border: 'rgba(255,100,50,0.25)' },
    { emoji: '💀', label: 'Toxic Traits', plays: '1.8M', color: 'rgba(124,92,252,0.15)', border: 'rgba(124,92,252,0.25)' },
    { emoji: '👑', label: 'Main Character', plays: '1.4M', color: 'rgba(251,191,36,0.15)', border: 'rgba(251,191,36,0.25)' },
    { emoji: '🌙', label: 'Vibe Test', plays: '980K', color: 'rgba(240,64,160,0.15)', border: 'rgba(240,64,160,0.25)' },
    { emoji: '🎮', label: 'Gamer Type', plays: '760K', color: 'rgba(0,212,255,0.15)', border: 'rgba(0,212,255,0.25)' },
    { emoji: '🧠', label: 'Big Brain', plays: '540K', color: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.25)' },
  ]

  if (!mounted) return null

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>

      {/* BG Orbs */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', width: '700px', height: '700px',
          borderRadius: '50%', top: '-300px', left: '-200px',
          background: 'radial-gradient(circle, rgba(124,92,252,0.12) 0%, transparent 65%)',
          animation: 'float 10s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute', width: '500px', height: '500px',
          borderRadius: '50%', top: '20%', right: '-150px',
          background: 'radial-gradient(circle, rgba(240,64,160,0.1) 0%, transparent 65%)',
          animation: 'float 14s ease-in-out infinite reverse'
        }} />
        <div style={{
          position: 'absolute', width: '400px', height: '400px',
          borderRadius: '50%', bottom: '-100px', left: '30%',
          background: 'radial-gradient(circle, rgba(0,212,255,0.07) 0%, transparent 65%)',
          animation: 'float 18s ease-in-out infinite'
        }} />
      </div>

      {/* Grid lines */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      {/* Navbar */}
      <nav style={{
        position: 'relative', zIndex: 10,
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', padding: '20px 24px'
      }}>
        <div style={{
          fontSize: '20px', fontWeight: 800,
          fontFamily: 'var(--font-display)',
          background: 'linear-gradient(135deg, #7c5cfc, #f040a0)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
        }}>VibeCheck✓</div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => router.push('/quiz')}
            className="btn-ghost"
            style={{ padding: '9px 18px', borderRadius: 'var(--radius-full)', fontSize: '13px', fontWeight: 500 }}>
            Play Free
          </button>
          <button
            onClick={() => router.push('/login')}
            className="btn-primary"
            style={{ padding: '9px 18px', borderRadius: 'var(--radius-full)', fontSize: '13px' }}>
            Login
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        position: 'relative', zIndex: 10,
        padding: '32px 24px 16px', textAlign: 'center'
      }}>
        <div className="fade-up" style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          background: 'rgba(124,92,252,0.1)',
          border: '1px solid rgba(124,92,252,0.25)',
          borderRadius: 'var(--radius-full)',
          padding: '6px 14px', marginBottom: '24px'
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#7c5cfc', display: 'inline-block', animation: 'pulse-ring 1.5s ease infinite' }} />
          <span style={{ fontSize: '12px', color: '#a78bfa', fontWeight: 600, letterSpacing: '0.5px' }}>
            {count.toLocaleString()} quizzes taken today
          </span>
        </div>

        <h1 className="fade-up-1" style={{
          fontSize: 'clamp(44px, 11vw, 80px)',
          fontWeight: 800, lineHeight: 1.05,
          fontFamily: 'var(--font-display)',
          letterSpacing: '-2px', marginBottom: '16px'
        }}>
          Know Your<br />
          <span className="gradient-text-tri">True Vibe.</span>
        </h1>

        <p className="fade-up-2" style={{
          fontSize: '15px', color: 'var(--gray3)',
          maxWidth: '300px', margin: '0 auto 36px',
          lineHeight: 1.65, fontWeight: 300
        }}>
          AI-powered personality quizzes. Share results. Go viral on TikTok.
        </p>

        <div className="fade-up-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
          <button
            onClick={() => router.push('/quiz')}
            className="btn-primary"
            style={{
              padding: '18px 44px', borderRadius: 'var(--radius-full)',
              fontSize: '16px', width: '100%', maxWidth: '320px',
              animation: 'glow 3s ease infinite'
            }}>
            Check Your Vibe 🔥
          </button>
          <span style={{ fontSize: '12px', color: 'var(--gray3)' }}>Free forever • No signup needed</span>
        </div>
      </section>

      {/* Social Proof Avatars */}
      <section className="fade-up-4" style={{
        position: 'relative', zIndex: 10,
        padding: '24px', textAlign: 'center'
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0' }}>
          {['🧑🏾', '👩🏻', '🧑🏿', '👩🏽', '🧑🏼'].map((emoji, i) => (
            <div key={i} style={{
              width: '36px', height: '36px', borderRadius: '50%',
              background: `hsl(${i * 60}, 60%, 20%)`,
              border: '2px solid var(--bg)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '18px', marginLeft: i === 0 ? 0 : '-10px',
              zIndex: 5 - i
            }}>{emoji}</div>
          ))}
        </div>
        <p style={{ fontSize: '13px', color: 'var(--gray3)', marginTop: '10px' }}>
          <strong style={{ color: 'white' }}>500K+</strong> players worldwide
        </p>
      </section>

      {/* Today's Featured Quiz */}
      <section style={{ position: 'relative', zIndex: 10, padding: '0 20px 24px' }}>
        <div style={{
          borderRadius: 'var(--radius-xl)',
          background: 'linear-gradient(135deg, rgba(124,92,252,0.15), rgba(240,64,160,0.15))',
          border: '1px solid rgba(124,92,252,0.25)',
          padding: '24px', position: 'relative', overflow: 'hidden'
        }}>
          {/* Decorative */}
          <div style={{
            position: 'absolute', top: '-30px', right: '-30px',
            width: '120px', height: '120px', borderRadius: '50%',
            background: 'rgba(124,92,252,0.15)'
          }} />

          <div style={{
            fontSize: '11px', fontWeight: 700, color: '#a78bfa',
            textTransform: 'uppercase', letterSpacing: '2px',
            marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px'
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#a78bfa', display: 'inline-block' }} />
            Today's Quiz
          </div>

          <h2 style={{
            fontSize: '22px', fontWeight: 800,
            fontFamily: 'var(--font-display)', marginBottom: '6px'
          }}>What's Your Rizz Level? 🔥</h2>

          <p style={{ fontSize: '13px', color: 'var(--gray3)', marginBottom: '20px' }}>
            10 questions • 2 min • 847K played today
          </p>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button
              onClick={() => router.push('/quiz')}
              className="btn-primary"
              style={{ padding: '12px 28px', borderRadius: 'var(--radius-full)', fontSize: '14px', flex: 1 }}>
              Play Now →
            </button>
            <div style={{
              padding: '12px 16px', borderRadius: 'var(--radius-full)',
              background: 'rgba(255,255,255,0.06)',
              fontSize: '13px', color: 'var(--gray3)',
              border: '1px solid rgba(255,255,255,0.1)'
            }}>🔥 Trending</div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ position: 'relative', zIndex: 10, padding: '0 20px 24px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', marginBottom: '14px'
        }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
            All Categories
          </h3>
          <span style={{ fontSize: '12px', color: 'var(--gray3)', cursor: 'pointer' }}>See all →</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {categories.map((cat, i) => (
            <div
              key={cat.label}
              onClick={() => router.push('/quiz')}
              className="card"
              style={{
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                cursor: 'pointer',
                background: cat.color,
                borderColor: cat.border,
                animation: `fadeUp 0.5s ease ${i * 0.08}s both`
              }}>
              <span style={{ fontSize: '28px', display: 'block', marginBottom: '8px' }}>{cat.emoji}</span>
              <div style={{ fontSize: '14px', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: '2px' }}>
                {cat.label}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--gray3)' }}>{cat.plays} plays</div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{
        position: 'relative', zIndex: 10,
        padding: '0 20px 60px', textAlign: 'center'
      }}>
        <div style={{
          borderRadius: 'var(--radius-xl)',
          background: 'var(--bg2)',
          border: '1px solid rgba(255,255,255,0.07)',
          padding: '28px 24px'
        }}>
          <h3 style={{
            fontSize: '20px', fontWeight: 800,
            fontFamily: 'var(--font-display)', marginBottom: '8px'
          }}>Save Your Results 💾</h3>
          <p style={{ fontSize: '14px', color: 'var(--gray3)', marginBottom: '20px' }}>
            Create a free account to track all your quiz scores and challenge friends!
          </p>
          <button
            onClick={() => router.push('/login')}
            className="btn-primary"
            style={{ padding: '14px 36px', borderRadius: 'var(--radius-full)', fontSize: '15px', width: '100%' }}>
            Create Free Account 🚀
          </button>
        </div>
      </section>
    </main>
  )
}
