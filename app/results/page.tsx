'use client'
import { useSearchParams, useRouter } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'

function ResultsContent() {
  const params = useSearchParams()
  const router = useRouter()
  const score = parseInt(params.get('score') || '75')
  const quiz = params.get('quiz') || "What's Your Rizz Level?"
  const [animScore, setAnimScore] = useState(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0
      const interval = setInterval(() => {
        start += 2
        if (start >= score) {
          setAnimScore(score)
          clearInterval(interval)
        } else {
          setAnimScore(start)
        }
      }, 20)
    }, 500)
    return () => clearTimeout(timer)
  }, [score])

  const getLabel = (s: number) => {
    if (s >= 80) return { text: 'Legendary 👑', color: '#f59e0b' }
    if (s >= 60) return { text: 'Smooth 😎', color: '#8b5cf6' }
    if (s >= 40) return { text: 'Mid 💀', color: '#ec4899' }
    return { text: 'Needs Work 😭', color: '#06b6d4' }
  }

  const label = getLabel(score)

  const handleShare = () => {
    const text = `I scored ${score}% on "${quiz}" 🔥\nCheck your vibe at vibecheck.app`
    if (navigator.share) {
      navigator.share({ text })
    } else {
      navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <main style={{
      minHeight: '100vh', background: '#050508',
      fontFamily: "'Syne', sans-serif",
      padding: '0 24px 60px'
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Grotesk:wght@300;400;500&display=swap" rel="stylesheet" />

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.5); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes confetti {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100px) rotate(720deg); opacity: 0; }
        }
      `}</style>

      {/* Back */}
      <div style={{ padding: '20px 0 0' }}>
        <button
          onClick={() => router.push('/')}
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px', padding: '8px 16px',
            color: 'rgba(255,255,255,0.6)', cursor: 'pointer',
            fontSize: '14px', fontFamily: 'inherit'
          }}>← Home</button>
      </div>

      {/* Result Card */}
      <div style={{
        marginTop: '32px', textAlign: 'center',
        animation: 'fadeUp 0.8s ease forwards'
      }}>
        {/* Score Circle */}
        <div style={{
          width: '160px', height: '160px',
          borderRadius: '50%', margin: '0 auto 24px',
          background: `conic-gradient(${label.color} ${animScore * 3.6}deg, rgba(255,255,255,0.05) 0deg)`,
          display: 'flex', alignItems: 'center',
          justifyContent: 'center', position: 'relative',
          animation: 'scaleIn 0.6s ease 0.3s both'
        }}>
          <div style={{
            width: '130px', height: '130px',
            borderRadius: '50%', background: '#050508',
            display: 'flex', alignItems: 'center',
            justifyContent: 'center', flexDirection: 'column'
          }}>
            <span style={{
              fontSize: '42px', fontWeight: 800, color: 'white',
              lineHeight: 1
            }}>{animScore}%</span>
          </div>
        </div>

        <div style={{
          fontSize: '28px', fontWeight: 800,
          color: label.color, marginBottom: '8px'
        }}>{label.text}</div>

        <p style={{
          fontSize: '15px', color: 'rgba(255,255,255,0.5)',
          fontFamily: "'Space Grotesk', sans-serif",
          marginBottom: '8px'
        }}>{quiz}</p>

        <p style={{
          fontSize: '13px', color: 'rgba(255,255,255,0.3)',
          fontFamily: "'Space Grotesk', sans-serif",
          marginBottom: '32px'
        }}>
          Better than {100 - score}% of players 💀
        </p>

        {/* Result Description */}
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '20px', padding: '20px',
          marginBottom: '24px', textAlign: 'left',
          animation: 'fadeUp 0.8s ease 0.4s both'
        }}>
          <p style={{
            fontSize: '14px', color: 'rgba(255,255,255,0.7)',
            lineHeight: 1.6, margin: 0,
            fontFamily: "'Space Grotesk', sans-serif"
          }}>
            {score >= 80
              ? "You're built different 😤 Natural charm, effortless vibes. People gravitate toward you without you even trying. The main character energy is unmatched fr fr."
              : score >= 60
              ? "Solid rizz ngl 🔥 You know what you're doing most of the time. A few tweaks and you'll be legendary. The potential is there fr."
              : score >= 40
              ? "Mid tier but fixable 💀 You've got moments of greatness buried under some awkward choices. The glow up is coming bestie."
              : "We'll fix this together bestie 😭 There's nowhere to go but up. Take this as a sign to level up your social game fr."}
          </p>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button
            onClick={handleShare}
            style={{
              padding: '16px', borderRadius: '16px',
              background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
              border: 'none', color: 'white',
              fontSize: '15px', fontWeight: 700,
              cursor: 'pointer', fontFamily: 'inherit'
            }}>
            {copied ? '✅ Copied!' : '🔥 Share Result'}
          </button>

          <button
            onClick={() => router.push('/quiz')}
            style={{
              padding: '16px', borderRadius: '16px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'white', fontSize: '15px',
              fontWeight: 700, cursor: 'pointer',
              fontFamily: 'inherit'
            }}>
            Play Again 🎮
          </button>

          <button
            onClick={() => router.push('/login')}
            style={{
              padding: '16px', borderRadius: '16px',
              background: 'transparent',
              border: '1px solid rgba(139,92,246,0.3)',
              color: '#a78bfa', fontSize: '14px',
              cursor: 'pointer', fontFamily: 'inherit'
            }}>
            Save Results → Create Account
          </button>
        </div>
      </div>
    </main>
  )
}

export default function ResultsPage() {
  return (
    <Suspense>
      <ResultsContent />
    </Suspense>
  )
}
