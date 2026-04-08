'use client'
import React from 'react'

export default function IPhoneFrame({ children, time = '9:41' }: { children: React.ReactNode, time?: string }) {
  return (
    <div style={{
      width: 393, height: 852, borderRadius: 55, position: 'relative',
      background: '#1c1c1e',
      boxShadow: '0 0 0 2px #333, 0 0 0 4px #1a1a1a, 0 30px 80px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(255,255,255,0.04)',
      overflow: 'hidden',
      flexShrink: 0,
    }}>
      {/* Dynamic Island */}
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 126, height: 37, borderRadius: 22,
        background: '#000', zIndex: 50,
      }}>
        <div style={{ position: 'absolute', left: 30, top: 12, width: 12, height: 12, borderRadius: '50%', background: '#1c1c2e' }} />
      </div>

      {/* Status Bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 54, zIndex: 40,
        display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
        padding: '0 32px 6px',
        background: 'transparent',
      }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: '#fff' }}>{time}</span>
        <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
          <svg width="17" height="12" viewBox="0 0 17 12" fill="#fff"><path d="M1 4.5C3.1 1.6 6.4 0 10 0c3.5 0 6.2 1.5 8 4" stroke="#fff" strokeWidth="1.2" fill="none"/><path d="M3.5 7C5 5 7.2 3.8 10 3.8c2.7 0 4.7 1.2 6 3" stroke="#fff" strokeWidth="1.2" fill="none"/><circle cx="10" cy="10" r="2" fill="#fff"/></svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="#fff"><rect x="0" y="1" width="3" height="10" rx="0.5" opacity="0.3"/><rect x="4.5" y="1" width="3" height="10" rx="0.5" opacity="0.5"/><rect x="9" y="1" width="3" height="10" rx="0.5" opacity="0.8"/><rect x="13.5" y="1" width="3" height="10" rx="0.5"/></svg>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ width: 25, height: 12, borderRadius: 3, border: '1px solid rgba(255,255,255,0.35)', position: 'relative', padding: 1.5 }}>
              <div style={{ width: '75%', height: '100%', borderRadius: 1.5, background: '#fff' }} />
            </div>
            <div style={{ width: 1.5, height: 5, background: 'rgba(255,255,255,0.35)', borderRadius: '0 1px 1px 0', marginLeft: 1 }} />
          </div>
        </div>
      </div>

      {/* Screen Content */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 55, overflow: 'hidden',
        background: '#000',
      }}>
        {children}
      </div>

      {/* Home Indicator */}
      <div style={{
        position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)',
        width: 134, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.2)', zIndex: 50,
      }} />
    </div>
  )
}
