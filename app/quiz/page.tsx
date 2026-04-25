'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const QUIZ = {
  title: "What's Your Rizz Level?",
  emoji: '🔥',
  category: 'Rizz Check',
  questions: [
    { q: "Someone cute texts you first. You...", options: ["Reply instantly 😭", "Wait 2 hours 😎", "Leave on read 💀", "Send a meme 😂"] },
    { q: "Your pickup line is...", options: ["A nerdy pun 🤓", "Just vibe silently", "Send a meme 💀", "Just say hi"] },
    { q: "Your friend says you're...", options: ["Too much 💅", "A mystery 🌙", "The funny one 😂", "Too shy 🫣"] },
    { q: "On a date you...", options: ["Talk too much", "Let them talk", "Make it awkward", "Just vibe 😎"] },
    { q: "Your texting style is...", options: ["Double texter 😭", "One word replies", "Essay sender", "Emoji only 💀"] },
  ]
}

export default function QuizPage() {
  const router = useRouter()
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [transitioning, setTransitioning] = useState(false)
  const progress = (current / QUIZ.questions.length) * 100
  const q = QUIZ.questions[current]

  const handleAnswer = (idx: number) => {
    if (transitioning || selected !== null) return
    setSelected(idx)
    setTransitioning(true)
    setTimeout(() => {
      const newAnswers = [...answers, idx]
      setAnswers(newAnswers)
      if (current + 1 >= QUIZ.questions.length) {
        const score = Math.round((newAnswers.reduce((a, b) => a + b, 0) / (QUIZ.questions.length * 3)) * 100)
        router.push(`/results?score=${score}&quiz=${encodeURIComponent(QUIZ.title)}`)
      } else {
        setCurrent(c => c + 1)
        setSelected(null)
        setTransitioning(false)
      }
    }, 700)
  }

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg)', position: 'relative' }}>

      {/* BG Glow */}
      <div style={{
        position: 'fixed', width: '500px', height: '500px',
        borderRadius: '50%', top: '-200px', right: '-200px',
        background: 'radial-gradient(circle, rgba(124,92,252,0.1) 0%, transparent 65%)',
        pointerEvents: 'none', zIndex: 0
      }} />

      {/* Header */}
      <div style={{
        position: 'relative', zIndex: 10,
        padding: '20px 20px 0',
        display: 'flex', alignItems: 'center', gap: '12px'
      }}>
        <button
          onClick={() => router.push('/')}
          className="btn-ghost"
          style={{ padding: '10px 14px', borderRadius: 'var(--radius-sm)', fontSize: '16px', flexShrink: 0 }}>
          ←
        </button>
        <div style={{ flex: 1 }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            fontSize: '12px', color: 'var(--gray3)',
            marginBottom: '8px', fontWeight: 500
          }}>
            <span>{current + 1} / {QUIZ.questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div style={{
            height: '6px', background: 'var(--gray1)',
            borderRadius: 'var(--radius-full)', overflow: 'hidden'
          }}>
            <div style={{
              height: '100%', width: `${progress}%`,
              background: 'linear-gradient(90deg, #7c5cfc, #f040a0)',
              borderRadius: 'var(--radius-full)',
              transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: '0 0 10px rgba(124,92,252,0.5)'
            }} />
          </div>
        </div>
      </div>

      {/* Category Badge */}
      <div style={{
        position: 'relative', zIndex: 10,
        padding: '16px 20px 0'
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          background: 'rgba(124,92,252,0.1)',
          border: '1px solid rgba(124,92,252,0.2)',
          borderRadius: 'var(--radius-full)',
          padding: '5px 12px'
        }}>
          <span>{QUIZ.emoji}</span>
          <span style={{ fontSize: '12px', color: '#a78bfa', fontWeight: 600 }}>{QUIZ.category}</span>
        </div>
      </div>

      {/* Question */}
      <div style={{
        position: 'relative', zIndex: 10,
        padding: '20px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(124,92,252,0.1), rgba(240,64,160,0.08))',
          border: '1px solid rgba(124,92,252,0.2)',
          borderRadius: 'var(--radius-xl)', padding: '28px 24px',
          marginBottom: '20px', position: 'relative', overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', top: '-40px', right: '-40px',
            width: '150px', height: '150px', borderRadius: '50%',
            background: 'rgba(124,92,252,0.1)'
          }} />
          <p style={{
            fontSize: '21px', fontWeight: 700,
            fontFamily: 'var(--font-display)',
            lineHeight: 1.35, position: 'relative', zIndex: 1
          }}>{q.q}</p>
        </div>

        {/* Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {q.options.map((opt, i) => {
            const isSelected = selected === i
            const isWrong = selected !== null && !isSelected

            return (
              <button
                key={`${current}-${i}`}
                onClick={() => handleAnswer(i)}
                style={{
                  padding: '18px 20px',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${isSelected ? 'rgba(124,92,252,0.8)' : 'rgba(255,255,255,0.08)'}`,
                  background: isSelected
                    ? 'linear-gradient(135deg, rgba(124,92,252,0.25), rgba(240,64,160,0.15))'
                    : 'rgba(255,255,255,0.03)',
                  color: isSelected ? 'white' : 'var(--gray4)',
                  fontSize: '15px', textAlign: 'left',
                  cursor: transitioning ? 'default' : 'pointer',
                  fontFamily: 'var(--font-body)', fontWeight: 500,
                  transition: 'all 0.25s ease',
                  transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                  opacity: isWrong ? 0.4 : 1,
                  animation: `fadeUp 0.4s ease ${i * 0.07}s both`,
                  boxShadow: isSelected ? '0 0 20px rgba(124,92,252,0.3)' : 'none'
                }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{
                    width: '28px', height: '28px', borderRadius: '50%',
                    border: `1.5px solid ${isSelected ? '#7c5cfc' : 'rgba(255,255,255,0.15)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '12px', fontWeight: 700, flexShrink: 0,
                    background: isSelected ? '#7c5cfc' : 'transparent',
                    color: isSelected ? 'white' : 'var(--gray3)'
                  }}>
                    {isSelected ? '✓' : String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </main>
  )
}
