'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const SAMPLE_QUIZ = {
  title: "What's Your Rizz Level? 🔥",
  category: "Rizz Check",
  questions: [
    {
      q: "Someone cute texts you first. You...",
      options: ["Reply instantly 😭", "Wait 2 hours 😎", "Leave on read 💀", "Send a meme 😂"]
    },
    {
      q: "Your pickup line is...",
      options: ["A nerdy pun 🤓", "Just vibe silently", "Send a meme 💀", "Just say hi"]
    },
    {
      q: "Your friend says you're...",
      options: ["Too much 💅", "A mystery 🌙", "The funny one 😂", "Too shy 🫣"]
    },
    {
      q: "On a date you...",
      options: ["Talk too much", "Let them talk", "Make it awkward", "Just vibe 😎"]
    },
    {
      q: "Your texting style is...",
      options: ["Double texter 😭", "One word replies", "Essay sender", "Emoji only 💀"]
    }
  ]
}

export default function QuizPage() {
  const router = useRouter()
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [animating, setAnimating] = useState(false)
  const progress = ((current) / SAMPLE_QUIZ.questions.length) * 100

  const handleAnswer = (idx: number) => {
    if (animating) return
    setSelected(idx)
    setAnimating(true)
    setTimeout(() => {
      const newAnswers = [...answers, idx]
      setAnswers(newAnswers)
      setSelected(null)
      setAnimating(false)
      if (current + 1 >= SAMPLE_QUIZ.questions.length) {
        const score = Math.floor((newAnswers.reduce((a, b) => a + b, 0) / (SAMPLE_QUIZ.questions.length * 3)) * 100)
        router.push(`/results?score=${score}&quiz=${encodeURIComponent(SAMPLE_QUIZ.title)}`)
      } else {
        setCurrent(c => c + 1)
      }
    }, 600)
  }

  const q = SAMPLE_QUIZ.questions[current]

  return (
    <main style={{
      minHeight: '100vh', background: '#050508',
      fontFamily: "'Syne', sans-serif", padding: '0 0 40px'
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Grotesk:wght@300;400;500&display=swap" rel="stylesheet" />

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .option-btn:hover {
          background: rgba(139,92,246,0.2) !important;
          border-color: rgba(139,92,246,0.5) !important;
          transform: translateX(4px);
        }
      `}</style>

      {/* Header */}
      <div style={{
        padding: '20px 24px 16px',
        display: 'flex', alignItems: 'center', gap: '16px'
      }}>
        <button
          onClick={() => router.push('/')}
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px', padding: '8px 12px',
            color: 'white', cursor: 'pointer',
            fontSize: '16px'
          }}>←</button>
        <div style={{ flex: 1 }}>
          <div style={{
            fontSize: '12px', color: 'rgba(255,255,255,0.4)',
            fontFamily: "'Space Grotesk', sans-serif",
            marginBottom: '6px'
          }}>
            Question {current + 1} of {SAMPLE_QUIZ.questions.length}
          </div>
          <div style={{
            height: '4px', background: 'rgba(255,255,255,0.08)',
            borderRadius: '100px', overflow: 'hidden'
          }}>
            <div style={{
              height: '100%', width: `${progress}%`,
              background: 'linear-gradient(90deg, #8b5cf6, #ec4899)',
              borderRadius: '100px',
              transition: 'width 0.5s ease'
            }} />
          </div>
        </div>
      </div>

      {/* Quiz Title */}
      <div style={{ padding: '0 24px 24px' }}>
        <div style={{
          fontSize: '11px', fontWeight: 700,
          color: '#a78bfa', textTransform: 'uppercase',
          letterSpacing: '2px', marginBottom: '4px',
          fontFamily: "'Space Grotesk', sans-serif"
        }}>{SAMPLE_QUIZ.category}</div>
        <h1 style={{
          fontSize: '20px', fontWeight: 800,
          color: 'white', margin: 0
        }}>{SAMPLE_QUIZ.title}</h1>
      </div>

      {/* Question */}
      <div style={{
        padding: '0 24px 32px',
        animation: 'slideIn 0.4s ease forwards',
        key: current
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(236,72,153,0.1))',
          border: '1px solid rgba(139,92,246,0.2)',
          borderRadius: '24px', padding: '28px 24px',
          marginBottom: '24px'
        }}>
          <p style={{
            fontSize: '22px', fontWeight: 700,
            color: 'white', margin: 0, lineHeight: 1.3
          }}>{q.q}</p>
        </div>

        {/* Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {q.options.map((opt, i) => (
            <button
              key={i}
              className="option-btn"
              onClick={() => handleAnswer(i)}
              style={{
                padding: '16px 20px',
                borderRadius: '16px',
                border: `1px solid ${selected === i ? 'rgba(139,92,246,0.8)' : 'rgba(255,255,255,0.08)'}`,
                background: selected === i
                  ? 'rgba(139,92,246,0.3)'
                  : 'rgba(255,255,255,0.03)',
                color: 'white', fontSize: '15px',
                textAlign: 'left', cursor: 'pointer',
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 500,
                transition: 'all 0.2s ease',
                animation: `fadeUp 0.3s ease ${i * 0.05}s both`
              }}>
              {opt}
            </button>
          ))}
        </div>
      </div>
    </main>
  )
}
