'use client'
import { useSearchParams, useRouter } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'

function Results() {
  const params = useSearchParams()
  const router = useRouter()
  const score = parseInt(params.get('score') || '75')
  const quiz = params.get('quiz') || "Rizz Level"
  const [animScore, setAnimScore] = useState(0)
  const [copied, setCopied] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setShowConfetti(true)
      let s = 0
      const iv = setInterval(() => {
        s += 1.5
        if (s >= score) { setAnimScore(score); clearInterval(iv) }
        else setAnimScore(Math.round(s))
      }, 16)
    }, 400)
  }, [score])

  const getResult = (s: number) => {
    if (s >= 85) return { label: 'Legendary', sub: 'Built different fr 👑', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.25)' }
    if (s >= 65) return { label: 'Smooth', sub: 'You got it like that 😎', color: '#7c5cfc', bg: 'rgba(124,92,252,0.1)', border: 'rgba(124,92,252,0.25)' }
    if (s >= 45) return { label: 'Mid', sub: 'Room to grow bestie 💀', color: '#f040a0', bg: 'rgba(240,64,160,0.1)', border: 'rgba(240,64,160,0.25)' }
    return { label: 'Needs Work', sub: 'The glow up is coming 😭', color: '#00d4ff', bg: 'rgba(0,212,255,0.1)', border: 'rgba(0,212,255,0.25)' }
  }

  const result = getResult(score)
  const circumference = 2 * Math.PI * 54
  const strokeDash = (animScore / 100) * circumference

  const handleShare = () => {
    const text = `I scored ${score}% on "${quiz}" 🔥\nCheck your vibe → vibecheck.app`
    if (navigator.share) navigator.share({ title: 'VibeCheck', text })
    else { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  }

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg)', padding: '0 20px 60px', position: 'relative' }}>

      {/* BG */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: `radial-gradient(circle at 50% 30%, ${result.bg} 0%, transparent 60%)`
      }} />

      <div style={{ position: 'relative', zIndex: 10 }}>
        {/* Back */}
        <div style={{ padding: '20px 0 24px' }}>
          <button onClick={() => router.push('/')} className="btn-ghost"
            style={{ padding: '10px 16px', borderRadius: 'var(--radius-sm)', fontSize: '13px' }}>
            ← Home
          </button>
        </div>

        {/* Result Badge */}
        <div className="fade-up" style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            display: 'inline-block',
            background: result.bg, border: `1px solid ${result.border}`,
            borderRadius: 'var(--radius-full)', padding: '6px 18px',
            fontSize: '12px', fontWeight: 700, color: result.color,
            textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '16px'
          }}>
            {result.label}
          </div>

          {/* SVG Score Ring */}
          <div style={{ position: 'relative', width: '180px', height: '180px', margin: '0 auto 16px' }}>
            <svg width="180" height="180" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="90" cy="90" r="54" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
              <circle
                cx="90" cy="90" r="54" fill="none"
                stroke={result.color}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${strokeDash} ${circumference}`}
                style={{
                  transition: 'stroke-dasharray 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  filter: `drop-shadow(0 0 8px ${result.color})`
                }}
              />
            </svg>
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center'
            }}>
              <span style={{
                fontSize: '42px', fontWeight: 800,
                fontFamily: 'var(--font-display)',
                color: result.color, lineHeight: 1
              }}>{animScore}%</span>
              <span style={{ fontSize: '12px', color: 'var(--gray3)', marginTop: '2px' }}>rizz score</span>
            </div>
          </div>

          <h1 style={{
            fontSize: '28px', fontWeight: 800,
            fontFamily: 'var(--font-display)', marginBottom: '4px'
          }}>{result.sub}</h1>
          <p style={{ fontSize: '14px', color: 'var(--gray3)' }}>
            Better than {100 - score}% of players 🎯
          </p>
        </div>

        {/* Result Card */}
        <div className="fade-up-2 card" style={{
          borderRadius: 'var(--radius-xl)',
          padding: '20px', marginBottom: '16px'
        }}>
          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--gray3)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Your Analysis
          </div>
          <p style={{ fontSize: '14px', color: 'var(--gray4)', lineHeight: 1.65 }}>
            {score >= 85
              ? "Natural charm, effortless energy. You don't try — you just ARE. People gravitate toward you without you even noticing. The main character energy is unmatched fr fr 💅"
              : score >= 65
              ? "Solid game ngl 🔥 You know what you're doing most of the time. A few tweaks and you'll be legendary. The potential is genuinely there bestie."
              : score >= 45
              ? "Mid tier but fixable bestie 💀 You've got moments of greatness buried under some awkward choices. The glow up arc is about to start."
              : "We'll fix this together 😭 There's nowhere to go but UP. Take this as a sign from the universe to level up your social game fr."}
          </p>
        </div>

        {/* Stats Row */}
        <div className="fade-up-3" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
          {[
            { label: 'Quiz', value: quiz.slice(0, 12) + (quiz.length > 12 ? '...' : '') },
            { label: 'Rank', value: `Top ${score >= 70 ? '20' : score >= 50 ? '50' : '80'}%` },
          ].map(stat => (
            <div key={stat.label} className="card" style={{ borderRadius: 'var(--radius-md)', padding: '14px', textAlign: 'center' }}>
              <div style={{ fontSize: '16px', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: '2px' }}>{stat.value}</div>
              <div style={{ fontSize: '11px', color: 'var(--gray3)', textTransform: 'uppercase', letterSpacing: '1px' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="fade-up-4" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button onClick={handleShare} className="btn-primary"
            style={{ padding: '17px', borderRadius: 'var(--radius-md)', fontSize: '15px', width: '100%' }}>
            {copied ? '✅ Copied to clipboard!' : '🔥 Share on TikTok'}
          </button>
          <button onClick={() => router.push('/quiz')} className="btn-ghost"
            style={{ padding: '17px', borderRadius: 'var(--radius-md)', fontSize: '15px', width: '100%' }}>
            Play Again 🎮
          </button>
          <button onClick={() => router.push('/login')} style={{
            padding: '14px', borderRadius: 'var(--radius-md)', fontSize: '14px',
            background: 'transparent', border: `1px solid ${result.border}`,
            color: result.color, cursor: 'pointer', fontFamily: 'var(--font-body)', fontWeight: 500
          }}>
            Save Result → Create Account
          </button>
        </div>
      </div>
    </main>
  )
}

export default function ResultsPage() {
  return <Suspense fallback={<div style={{ background: '#06060a', minHeight: '100vh' }} />}><Results /></Suspense>
}
