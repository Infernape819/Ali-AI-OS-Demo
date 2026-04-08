'use client'
import Link from 'next/link'

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(145deg, #0a0a0f 0%, #121218 50%, #0d0d14 100%)', gap: 48 }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🐜</div>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#fff', marginBottom: 8 }}>Smart Card Hub</h1>
        <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.4)', letterSpacing: 2 }}>AI OS 时代信用卡管家 · 产品 Demo</p>
      </div>
      <div style={{ display: 'flex', gap: 16 }}>
        {[
          { href: '/story1', label: 'Story 1', desc: '一句话还款', icon: '💳' },
          { href: '/story2', label: 'Story 2', desc: '智能优化还款', icon: '📊' },
          { href: '/story3', label: 'Story 3', desc: '安全确认还款', icon: '🔒' },
          { href: '/story4', label: 'Story 4', desc: '智能用卡+里程兑换', icon: '✈️' },
        ].map(s => (
          <Link key={s.href} href={s.href} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
            padding: '32px 36px', borderRadius: 20, background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)', textDecoration: 'none',
            transition: 'all 0.3s', cursor: 'pointer',
          }}>
            <div style={{ fontSize: 36 }}>{s.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>{s.label}</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>{s.desc}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
