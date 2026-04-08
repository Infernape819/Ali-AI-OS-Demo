'use client'
import React from 'react'

const APPS = [
  { name: '电话', icon: '📞', bg: '#34C759' },
  { name: 'Safari', icon: '🧭', bg: '#007AFF' },
  { name: '信息', icon: '💬', bg: '#34C759' },
  { name: '邮件', icon: '✉️', bg: '#007AFF' },
  { name: '相机', icon: '📷', bg: '#555' },
  { name: '照片', icon: '🌈', bg: '#FF9500' },
  { name: '设置', icon: '⚙️', bg: '#8E8E93' },
  { name: 'App Store', icon: '🅰️', bg: '#007AFF' },
  { name: '支付宝', icon: '🐜', bg: '#1677FF' },
  { name: 'Card Hub', icon: '💳', bg: 'linear-gradient(135deg, #1677FF, #0958d9)', highlight: true },
  { name: '携程旅行', icon: '✈️', bg: '#0086F9' },
  { name: '飞猪旅行', icon: '🐷', bg: '#FF6A00' },
  { name: '美团', icon: '🟡', bg: '#FFD100' },
  { name: '微信', icon: '💚', bg: '#07C160' },
  { name: '淘宝', icon: '🛒', bg: '#FF5000' },
  { name: '地图', icon: '🗺️', bg: '#34C759' },
  { name: '备忘录', icon: '📝', bg: '#FFD60A' },
  { name: '日历', icon: '📅', bg: '#FF3B30' },
  { name: '天气', icon: '🌤️', bg: '#5AC8FA' },
  { name: '音乐', icon: '🎵', bg: '#FF2D55' },
]

const DOCK = [
  { name: '电话', icon: '📞', bg: '#34C759' },
  { name: '微信', icon: '💚', bg: '#07C160' },
  { name: '支付宝', icon: '🐜', bg: '#1677FF' },
  { name: 'Safari', icon: '🧭', bg: '#007AFF' },
]

export default function HomeScreen({ onAppTap }: { onAppTap?: (name: string) => void }) {
  return (
    <div style={{
      width: '100%', height: '100%',
      background: 'linear-gradient(180deg, #1a1a3e 0%, #0d2137 30%, #162a40 60%, #1a3a4a 100%)',
      display: 'flex', flexDirection: 'column',
      paddingTop: 60,
    }}>
      {/* App Grid */}
      <div style={{
        flex: 1, padding: '10px 24px',
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '18px 0', alignContent: 'start',
      }}>
        {APPS.map((app, i) => (
          <div key={i} onClick={() => onAppTap?.(app.name)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, cursor: 'pointer',
          }}>
            <div style={{
              width: 60, height: 60, borderRadius: 14,
              background: app.bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 28, position: 'relative',
              boxShadow: app.highlight ? '0 0 16px rgba(22,119,255,0.5)' : '0 2px 8px rgba(0,0,0,0.3)',
              border: app.highlight ? '2px solid rgba(255,255,255,0.3)' : 'none',
              transition: 'transform 0.15s',
            }}>
              {app.icon}
              {app.highlight && (
                <div style={{
                  position: 'absolute', top: -4, right: -4,
                  width: 12, height: 12, borderRadius: '50%',
                  background: '#FF3B30', border: '2px solid #000',
                }} />
              )}
            </div>
            <span style={{ fontSize: 11, color: '#fff', textAlign: 'center', textShadow: '0 1px 3px rgba(0,0,0,0.6)' }}>
              {app.name}
            </span>
          </div>
        ))}
      </div>

      {/* Page Dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, padding: '8px 0' }}>
        <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(255,255,255,0.8)' }} />
        <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(255,255,255,0.25)' }} />
        <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(255,255,255,0.25)' }} />
      </div>

      {/* Dock */}
      <div style={{
        margin: '0 8px 4px',
        padding: '14px 20px 16px',
        borderRadius: 34,
        background: 'rgba(255,255,255,0.12)',
        backdropFilter: 'blur(30px)',
        display: 'flex', justifyContent: 'space-around',
      }}>
        {DOCK.map((app, i) => (
          <div key={i} onClick={() => onAppTap?.(app.name)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer',
          }}>
            <div style={{
              width: 60, height: 60, borderRadius: 14, background: app.bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
            }}>
              {app.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
