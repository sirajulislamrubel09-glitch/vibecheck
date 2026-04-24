'use client'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function Home() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const categories = [
    { emoji: '🔥', label: 'Rizz Check', color: '#ff6b35' },
    { emoji: '💀', label: 'Toxic Traits', color: '#8b5cf6' },
    { emoji: '🎮', label: 'Gamer Type', color: '#06b6d4' },
    { emoji: '🌙', label: 'Vibe Test', color: '#ec4899' },
    { emoji: '🧠', label: 'Big Brain', color: '#10b981' },
    { emoji: '👑', label: 'Main Character', color: '#f59e0b' },
  ]

  const stats = [
    { value: '2M+', label: 'Quizzes Taken' },
    { value: '500K+', label: 'Players' },
    { value: '50+', label: 'Daily Quizzes' },
  ]

  return (
    <main style={{
      minHeight: '100vh',
      background: '#050508',
      fontFamily: "'Syne', sans-serif",
      overflow: 'hidden',
      position: 'relative'
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Grotesk:wght@300;400;500&display=swap" rel="stylesheet" />

      {/* Animated background orbs */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden',
        pointerEvents: 'none'
      }}>
        <div style={{
          position: 'absolute', width: '600px', height: '600px',
          borderRadius: '50%', top: '-200px', left: '-200px',
          background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
          animation: 'float1 8s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute', width: '400px', height: '400px',
          borderRadius: '50%', bottom: '-100px', right: '-100px',
          background: 'radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)',
          animation: 'float2 10s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute', width: '300px', height: '300px',
          borderRadius: '50%', top: '40%', right: '20%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)',
          animation: 'float3 12s ease-in-out infinite'
        }} />
      </div>

      <style>{`
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, 30px) scale(1.1); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-20px, -20px); }
        }
        @keyframes float3 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -30px); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .quiz-card:hover {
          transform: translateY(-4px) scale(1.02);
          transition: all 0.3s ease;
        }
        .cta-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 0 40px rgba(139,92,246,0.5);
        }
        .cta-btn:active {
          transform: scale(0.98);
        }
      `}</style>

      {/* Navbar */}
      <nav style={{
        position: 'relative', zIndex: 10,
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', padding: '20px 24px'
      }}>
        <div style={{
          fontSize: '22px', fontWeight: 800,
          background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
        }}>
          VibeCheck✓
        </div>
        <button
          onClick={() => router.push('/login')}
          style={{
            padding: '8px 20px', borderRadius: '100px',
            border: '1px solid rgba(255,255,255,0.15)',
            background: 'rgba(255,255,255,0.05)',
            color: 'rgba(255,255,255,0.8)', fontSize: '14px',
            cursor: 'pointer', fontFamily: 'inherit'
          }}>
          Login
        </button>
      </nav>

      {/* Hero */}
      <section style={{
        position: 'relative', zIndex: 10,
        textAlign: 'center', padding: '40px 24px 20px',
        animation: 'fadeUp 0.8s ease forwards'
      }}>
        <div style={{
          display: 'inline-block',
          background: 'rgba(139,92,246,0.1)',
          border: '1px solid rgba(139,92,246,0.3)',
          borderRadius: '100px', padding: '6px 16px',
          fontSize: '13px', color: '#a78bfa',
          marginBottom: '24px', fontFamily: "'Space Grotesk', sans-serif"
        }}>
          ✨ New quizzes every day
        </div>

        <h1 style={{
          fontSize: 'clamp(40px, 10vw, 72px)',
          fontWeight: 800, lineHeight: 1.1,
          color: 'white', margin: '0 0 16px',
          letterSpacing: '-2px'
        }}>
          Find Your<br />
          <span style={{
            background: 'linear-gradient(135deg, #8b5cf6, #ec4899, #f59e0b)',
            backgroundSize: '200% auto',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animation: 'shimmer 3s linear infinite'
          }}>
            True Vibe
          </span>
        </h1>

        <p style={{
          fontSize: '16px', color: 'rgba(255,255,255,0.5)',
          maxWidth: '320px', margin: '0 auto 40px',
          lineHeight: 1.6, fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 300
        }}>
          AI-powered personality quizzes that actually slap. Share results. Challenge friends.
        </p>

        <button
          onClick={() => router.push('/quiz')}
          className="cta-btn"
          style={{
            padding: '16px 40px', borderRadius: '100px',
            background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
            border: 'none', color: 'white',
            fontSize: '16px', fontWeight: 700,
            cursor: 'pointer', fontFamily: 'inherit',
            transition: 'all 0.3s ease',
            display: 'block', margin: '0 auto 12px',
            width: 'fit-content'
          }}>
          Check Your Vibe 🔥
        </button>

        <p style={{
          fontSize: '12px', color: 'rgba(255,255,255,0.3)',
          fontFamily: "'Space Grotesk', sans-serif"
        }}>
          No signup needed to play
        </p>
      </section>

      {/* Stats */}
      <section style={{
        position: 'relative', zIndex: 10,
        display: 'flex', justifyContent: 'center',
        gap: '32px', padding: '20px 24px 40px',
        animation: 'fadeUp 0.8s ease 0.2s both'
      }}>
        {stats.map(stat => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '22px', fontWeight: 800,
              color: 'white', lineHeight: 1
            }}>{stat.value}</div>
            <div style={{
              fontSize: '11px', color: 'rgba(255,255,255,0.4)',
              fontFamily: "'Space Grotesk', sans-serif",
              marginTop: '4px'
            }}>{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Category Cards */}
      <section style={{
        position: 'relative', zIndex: 10,
        padding: '0 16px 40px',
        animation: 'fadeUp 0.8s ease 0.4s both'
      }}>
        <h2 style={{
          fontSize: '13px', fontWeight: 700,
          color: 'rgba(255,255,255,0.4)',
          textTransform: 'uppercase', letterSpacing: '2px',
          textAlign: 'center', marginBottom: '16px',
          fontFamily: "'Space Grotesk', sans-serif"
        }}>
          Trending Categories
        </h2>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '10px'
        }}>
          {categories.map((cat, i) => (
            <div
              key={cat.label}
              className="quiz-card"
              onClick={() => router.push('/quiz')}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px', padding: '16px',
                cursor: 'pointer', transition: 'all 0.3s ease',
                display: 'flex', alignItems: 'center', gap: '10px',
                animation: `fadeUp 0.5s ease ${0.1 * i}s both`
              }}>
              <span style={{ fontSize: '24px' }}>{cat.emoji}</span>
              <span style={{
                fontSize: '14px', fontWeight: 700,
                color: 'white', fontFamily: "'Space Grotesk', sans-serif"
              }}>{cat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Today's Quiz Banner */}
      <section style={{
        position: 'relative', zIndex: 10,
        padding: '0 16px 40px',
        animation: 'fadeUp 0.8s ease 0.6s both'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.2))',
          border: '1px solid rgba(139,92,246,0.3)',
          borderRadius: '24px', padding: '24px',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '11px', fontWeight: 700,
            color: '#a78bfa', textTransform: 'uppercase',
            letterSpacing: '2px', marginBottom: '8px',
            fontFamily: "'Space Grotesk', sans-serif"
          }}>Today's Quiz</div>
          <div style={{
            fontSize: '22px', fontWeight: 800,
            color: 'white', marginBottom: '8px'
          }}>What's Your Rizz Level? 🔥</div>
          <div style={{
            fontSize: '13px', color: 'rgba(255,255,255,0.5)',
            marginBottom: '20px', fontFamily: "'Space Grotesk', sans-serif"
          }}>10 questions • 2 min • 847K played today</div>
          <button
            onClick={() => router.push('/quiz')}
            style={{
              padding: '12px 32px', borderRadius: '100px',
              background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
              border: 'none', color: 'white',
              fontSize: '15px', fontWeight: 700,
              cursor: 'pointer', fontFamily: 'inherit',
              animation: 'pulse 2s infinite'
            }}>
            Play Now →
          </button>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{
        position: 'relative', zIndex: 10,
        padding: '0 16px 60px', textAlign: 'center'
      }}>
        <p style={{
          fontSize: '13px', color: 'rgba(255,255,255,0.3)',
          fontFamily: "'Space Grotesk', sans-serif", marginBottom: '8px'
        }}>Join 500K+ players worldwide</p>
        <button
          onClick={() => router.push('/login')}
          style={{
            padding: '12px 28px', borderRadius: '100px',
            border: '1px solid rgba(255,255,255,0.15)',
            background: 'transparent', color: 'rgba(255,255,255,0.7)',
            fontSize: '14px', cursor: 'pointer',
            fontFamily: 'inherit', fontWeight: 500
          }}>
          Create Free Account →
        </button>
      </section>
    </main>
  )
}
