'use client'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const router = useRouter()

  const recentQuizzes = [
    { title: "Rizz Level", score: 87, emoji: '🔥', time: '2h ago' },
    { title: "Toxic Traits", score: 62, emoji: '💀', time: '1d ago' },
    { title: "Main Character", score: 94, emoji: '👑', time: '2d ago' },
  ]

  const streakDays = [true, true, true, false, true, true, false]

  return (
    <main style={{
      minHeight: '100vh', background: '#050508',
      fontFamily: "'Syne', sans-serif",
      padding: '0 0 100px'
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Grotesk:wght@300;400;500&display=swap" rel="stylesheet" />

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Header */}
      <div style={{
        padding: '24px 20px 16px',
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <div style={{
            fontSize: '13px', color: 'rgba(255,255,255,0.4)',
            fontFamily: "'Space Grotesk', sans-serif"
          }}>Good vibes only 👋</div>
          <div style={{
            fontSize: '22px', fontWeight: 800, color: 'white'
          }}>Dashboard</div>
        </div>
        <div style={{
          width: '40px', height: '40px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
          display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: '16px',
          fontWeight: 800, color: 'white'
        }}>S</div>
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '10px', padding: '0 20px 20px',
        animation: 'fadeUp 0.5s ease forwards'
      }}>
        {[
          { label: 'Total Played', value: '24', emoji: '🎮' },
          { label: 'Best Score', value: '94%', emoji: '👑' },
          { label: 'Streak', value: '5 days', emoji: '🔥' },
          { label: 'Plan', value: 'Free', emoji: '⚡' },
        ].map(stat => (
          <div key={stat.label} style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '18px', padding: '16px'
          }}>
            <div style={{ fontSize: '22px', marginBottom: '4px' }}>{stat.emoji}</div>
            <div style={{
              fontSize: '20px', fontWeight: 800,
              color: 'white', lineHeight: 1
            }}>{stat.value}</div>
            <div style={{
              fontSize: '12px', color: 'rgba(255,255,255,0.4)',
              fontFamily: "'Space Grotesk', sans-serif",
              marginTop: '4px'
            }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Streak */}
      <div style={{ padding: '0 20px 20px' }}>
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '18px', padding: '16px'
        }}>
          <div style={{
            fontSize: '13px', fontWeight: 700,
            color: 'rgba(255,255,255,0.5)',
            textTransform: 'uppercase', letterSpacing: '1px',
            marginBottom: '12px',
            fontFamily: "'Space Grotesk', sans-serif"
          }}>This Week</div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'space-between' }}>
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '10px',
                  background: streakDays[i]
                    ? 'linear-gradient(135deg, #8b5cf6, #ec4899)'
                    : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${streakDays[i] ? 'transparent' : 'rgba(255,255,255,0.08)'}`,
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px'
                }}>
                  {streakDays[i] ? '✓' : ''}
                </div>
                <div style={{
                  fontSize: '10px', color: 'rgba(255,255,255,0.3)',
                  marginTop: '4px',
                  fontFamily: "'Space Grotesk', sans-serif"
                }}>{day}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upgrade Banner */}
      <div style={{ padding: '0 20px 20px' }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.2))',
          border: '1px solid rgba(139,92,246,0.3)',
          borderRadius: '18px', padding: '16px',
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{
              fontSize: '15px', fontWeight: 800, color: 'white'
            }}>Go Pro 👑</div>
            <div style={{
              fontSize: '12px', color: 'rgba(255,255,255,0.5)',
              fontFamily: "'Space Grotesk', sans-serif"
            }}>Unlimited + no ads</div>
          </div>
          <button style={{
            padding: '8px 16px', borderRadius: '100px',
            background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
            border: 'none', color: 'white',
            fontSize: '13px', fontWeight: 700,
            cursor: 'pointer', fontFamily: 'inherit'
          }}>$2.99/mo</button>
        </div>
      </div>

      {/* Recent */}
      <div style={{ padding: '0 20px' }}>
        <div style={{
          fontSize: '16px', fontWeight: 800, color: 'white',
          marginBottom: '12px'
        }}>Recent Quizzes</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {recentQuizzes.map(q => (
            <div key={q.title} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '16px', padding: '14px 16px',
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ fontSize: '24px' }}>{q.emoji}</span>
                <div>
                  <div style={{
                    fontSize: '14px', fontWeight: 700, color: 'white'
                  }}>{q.title}</div>
                  <div style={{
                    fontSize: '12px', color: 'rgba(255,255,255,0.4)',
                    fontFamily: "'Space Grotesk', sans-serif"
                  }}>{q.time}</div>
                </div>
              </div>
              <div style={{
                fontSize: '18px', fontWeight: 800,
                color: q.score >= 80 ? '#f59e0b' : q.score >= 60 ? '#8b5cf6' : '#ec4899'
              }}>{q.score}%</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Nav */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: 'rgba(5,5,8,0.95)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: '12px 0 20px',
        display: 'flex', justifyContent: 'space-around'
      }}>
        {[
          { icon: '🏠', label: 'Home', path: '/' },
          { icon: '🎮', label: 'Play', path: '/quiz' },
          { icon: '📊', label: 'Stats', path: '/dashboard' },
          { icon: '👤', label: 'Profile', path: '/dashboard' },
        ].map(item => (
          <button
            key={item.label}
            onClick={() => router.push(item.path)}
            style={{
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: '4px',
              background: 'transparent', border: 'none',
              cursor: 'pointer', padding: '4px 16px'
            }}>
            <span style={{ fontSize: '20px' }}>{item.icon}</span>
            <span style={{
              fontSize: '10px', color: 'rgba(255,255,255,0.4)',
              fontFamily: "'Space Grotesk', sans-serif"
            }}>{item.label}</span>
          </button>
        ))}
      </div>
    </main>
  )
}
