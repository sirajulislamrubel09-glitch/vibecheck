'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Dashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('home')

  const stats = [
    { label: 'Played', value: '24', icon: '🎮', color: '#7c5cfc' },
    { label: 'Best', value: '94%', icon: '👑', color: '#fbbf24' },
    { label: 'Streak', value: '5d', icon: '🔥', color: '#f040a0' },
    { label: 'Rank', value: '#1.2K', icon: '📊', color: '#00d4ff' },
  ]

  const recent = [
    { title: 'Rizz Level', score: 87, emoji: '🔥', time: '2h ago', color: '#7c5cfc' },
    { title: 'Toxic Traits', score: 62, emoji: '💀', time: '1d ago', color: '#f040a0' },
    { title: 'Main Character', score: 94, emoji: '👑', time: '2d ago', color: '#fbbf24' },
    { title: 'Gamer Type', score: 78, emoji: '🎮', time: '3d ago', color: '#00d4ff' },
  ]

  const streak = [true, true, true, false, true, true, false]
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

  const navItems = [
    { icon: '🏠', label: 'Home', id: 'home' },
    { icon: '🎮', label: 'Play', id: 'play' },
    { icon: '📊', label: 'Stats', id: 'stats' },
    { icon: '👤', label: 'Profile', id: 'profile' },
  ]

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg)', paddingBottom: '90px' }}>

      {/* BG */}
      <div style={{ position: 'fixed', width: '400px', height: '400px', borderRadius: '50%', top: '-150px', right: '-100px', background: 'radial-gradient(circle, rgba(124,92,252,0.1) 0%, transparent 65%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ position: 'relative', zIndex: 10 }}>

        {/* Header */}
        <div className="fade-up" style={{ padding: '24px 20px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '13px', color: 'var(--gray3)', marginBottom: '2px' }}>Good vibes ✌️</p>
            <h1 style={{ fontSize: '24px', fontWeight: 800, fontFamily: 'var(--font-display)' }}>Dashboard</h1>
          </div>
          <div style={{
            width: '44px', height: '44px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #7c5cfc, #f040a0)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', fontWeight: 800, fontFamily: 'var(--font-display)',
            boxShadow: '0 0 20px rgba(124,92,252,0.4)'
          }}>S</div>
        </div>

        {/* Stats Grid */}
        <div className="fade-up-1" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', padding: '0 20px 16px' }}>
          {stats.map(s => (
            <div key={s.label} className="card" style={{ borderRadius: 'var(--radius-md)', padding: '16px' }}>
              <span style={{ fontSize: '22px', display: 'block', marginBottom: '8px' }}>{s.icon}</span>
              <div style={{ fontSize: '22px', fontWeight: 800, fontFamily: 'var(--font-display)', color: s.color, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: '12px', color: 'var(--gray3)', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Streak */}
        <div className="fade-up-2" style={{ padding: '0 20px 16px' }}>
          <div className="card" style={{ borderRadius: 'var(--radius-lg)', padding: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span style={{ fontSize: '14px', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Weekly Streak</span>
              <span style={{ fontSize: '13px', color: '#f040a0', fontWeight: 600 }}>5 🔥</span>
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {days.map((day, i) => (
                <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{
                    height: '36px', borderRadius: 'var(--radius-sm)',
                    background: streak[i] ? 'linear-gradient(135deg, #7c5cfc, #f040a0)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${streak[i] ? 'transparent' : 'rgba(255,255,255,0.07)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '13px', boxShadow: streak[i] ? '0 0 10px rgba(124,92,252,0.3)' : 'none'
                  }}>{streak[i] ? '✓' : ''}</div>
                  <div style={{ fontSize: '10px', color: 'var(--gray3)', marginTop: '4px' }}>{day}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upgrade Banner */}
        <div className="fade-up-3" style={{ padding: '0 20px 16px' }}>
          <div style={{
            borderRadius: 'var(--radius-lg)', padding: '18px 20px',
            background: 'linear-gradient(135deg, rgba(124,92,252,0.2), rgba(240,64,160,0.15))',
            border: '1px solid rgba(124,92,252,0.3)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            animation: 'glow 3s ease infinite'
          }}>
            <div>
              <div style={{ fontSize: '16px', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: '2px' }}>Go Pro 👑</div>
              <div style={{ fontSize: '12px', color: 'var(--gray3)' }}>Unlimited quizzes • No ads</div>
            </div>
            <button className="btn-primary" style={{ padding: '10px 18px', borderRadius: 'var(--radius-full)', fontSize: '13px', whiteSpace: 'nowrap' }}>
              $2.99/mo
            </button>
          </div>
        </div>

        {/* Recent */}
        <div className="fade-up-4" style={{ padding: '0 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Recent Quizzes</h2>
            <span style={{ fontSize: '12px', color: 'var(--gray3)', cursor: 'pointer' }}>See all →</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {recent.map(q => (
              <div key={q.title} className="card" style={{
                borderRadius: 'var(--radius-md)', padding: '14px 16px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer'
              }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: 'var(--radius-sm)',
                    background: `${q.color}20`, border: `1px solid ${q.color}40`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px'
                  }}>{q.emoji}</div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 700, fontFamily: 'var(--font-display)' }}>{q.title}</div>
                    <div style={{ fontSize: '12px', color: 'var(--gray3)' }}>{q.time}</div>
                  </div>
                </div>
                <div style={{ fontSize: '20px', fontWeight: 800, fontFamily: 'var(--font-display)', color: q.color }}>
                  {q.score}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(6,6,10,0.92)',
        backdropFilter: 'blur(24px)',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        padding: '10px 0 20px',
        display: 'flex', justifyContent: 'space-around'
      }}>
        {navItems.map(item => (
          <button key={item.id}
            onClick={() => { setActiveTab(item.id); if (item.id === 'play') router.push('/quiz') }}
            style={{
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: '3px',
              background: 'transparent', border: 'none',
              cursor: 'pointer', padding: '4px 20px',
              opacity: activeTab === item.id ? 1 : 0.45,
              transition: 'all 0.2s ease'
            }}>
            <span style={{ fontSize: '22px' }}>{item.icon}</span>
            <span style={{
              fontSize: '10px', color: activeTab === item.id ? '#a78bfa' : 'var(--gray3)',
              fontWeight: activeTab === item.id ? 700 : 400
            }}>{item.label}</span>
          </button>
        ))}
      </div>

      {/* FAB */}
      <button
        onClick={() => router.push('/quiz')}
        className="btn-primary"
        style={{
          position: 'fixed', bottom: '80px', right: '20px', zIndex: 101,
          width: '56px', height: '56px', borderRadius: '50%',
          fontSize: '24px', boxShadow: '0 4px 20px rgba(124,92,252,0.5)',
          animation: 'glow 3s ease infinite'
        }}>
        +
      </button>
    </main>
  )
}
