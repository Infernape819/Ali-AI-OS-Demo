'use client'
import { useState, useEffect, useRef } from 'react'
import IPhoneFrame from '@/components/IPhoneFrame'
import HomeScreen from '@/components/HomeScreen'
import NavBar from '@/components/NavBar'

const CARDS = [
  { bank: '招商银行', last4: '8821', bill: 5230, due: '04-15', color: '#C41230' },
  { bank: '工商银行', last4: '6655', bill: 3450, due: '04-20', color: '#1A3C6E' },
]

const STEPS = [
  { label: 'iPhone 主屏', desc: '用户在 iPhone 15 主屏幕' },
  { label: '唤起 Siri', desc: '"帮我还信用卡"' },
  { label: 'Agent 生成方案', desc: 'Agent 查询并生成还款方案' },
  { label: '唤起 APP 确认', desc: 'Deep Link 唤起 Smart Card Hub' },
  { label: '逐笔确认', desc: '每笔还款需要单独安全验证' },
  { label: '指纹验证', desc: '生物识别完成安全认证' },
  { label: '查看审计日志', desc: '所有操作均可追溯' },
  { label: '完成', desc: '安全还款完成' },
]

export default function Story3() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const timerRef = useRef<any>(null)
  const [typedText, setTypedText] = useState('')
  const [confirmIdx, setConfirmIdx] = useState(-1)
  const [verifying, setVerifying] = useState(false)
  const [verified, setVerified] = useState<number[]>([])
  const [showLog, setShowLog] = useState(false)
  const [allDone, setAllDone] = useState(false)

  const reset = () => {
    setStep(0); setPlaying(false); setTypedText('');
    setConfirmIdx(-1); setVerifying(false); setVerified([]); setShowLog(false); setAllDone(false);
    if (timerRef.current) clearTimeout(timerRef.current)
  }

  const playDemo = () => {
    reset(); setPlaying(true); setStep(0)
    timerRef.current = setTimeout(() => {
      setStep(1)
      const text = '帮我还信用卡'
      let i = 0
      const iv = setInterval(() => {
        setTypedText(text.slice(0, i + 1)); i++
        if (i >= text.length) {
          clearInterval(iv)
          timerRef.current = setTimeout(() => {
            setStep(2)
            timerRef.current = setTimeout(() => {
              setStep(3)
              timerRef.current = setTimeout(() => {
                // Card 1 confirm
                setStep(4); setConfirmIdx(0)
                timerRef.current = setTimeout(() => {
                  // Fingerprint verify card 1
                  setStep(5); setVerifying(true)
                  timerRef.current = setTimeout(() => {
                    setVerifying(false); setVerified([0])
                    // Card 2 confirm
                    setConfirmIdx(1)
                    timerRef.current = setTimeout(() => {
                      // Fingerprint verify card 2
                      setVerifying(true)
                      timerRef.current = setTimeout(() => {
                        setVerifying(false); setVerified([0, 1])
                        // Show audit log
                        timerRef.current = setTimeout(() => {
                          setStep(6); setShowLog(true)
                          timerRef.current = setTimeout(() => {
                            setStep(7); setAllDone(true); setPlaying(false)
                          }, 2500)
                        }, 1000)
                      }, 1500)
                    }, 1200)
                  }, 1500)
                }, 1500)
              }, 1800)
            }, 1800)
          }, 1500)
        }
      }, 120)
    }, 1500)
  }

  useEffect(() => { return () => { if (timerRef.current) clearTimeout(timerRef.current) } }, [])

  const renderScreen = () => {
    if (step === 0) return <HomeScreen onAppTap={() => {}} />

    // Siri phase (steps 1-2)
    if (step <= 2) {
      return (
        <div style={{
          width: '100%', height: '100%',
          background: 'linear-gradient(180deg, #1a1a3e 0%, #0d1f35 50%, #111 100%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 80, gap: 16,
        }}>
          <div style={{
            position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
            width: 300, height: 300, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(120,80,255,0.25) 0%, transparent 70%)',
          }} />
          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: 'linear-gradient(135deg, #7B61FF, #FF6B6B, #4ECDC4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/></svg>
            </div>
          </div>
          <div style={{ fontSize: 18, fontWeight: 300, color: '#fff' }}>
            "{typedText}{step === 1 && typedText.length < 7 ? '|' : ''}"
          </div>
          {step >= 2 && (
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginTop: 8 }}>
              🐜 正在查询并生成还款方案...
            </div>
          )}
        </div>
      )
    }

    // App confirmation phase (steps 3+)
    return (
      <div style={{
        width: '100%', height: '100%',
        background: '#f2f2f7',
        display: 'flex', flexDirection: 'column', paddingTop: 54,
      }}>
        {/* App header */}
        <div style={{
          padding: '16px 20px 12px',
          background: 'linear-gradient(135deg, #1677FF, #0958d9)',
          color: '#fff',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🐜</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>安全还款确认</div>
              <div style={{ fontSize: 10, opacity: 0.7 }}>Smart Card Hub · 逐笔验证模式</div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, padding: 16, overflowY: 'auto' }}>
          {/* Security notice */}
          <div style={{
            padding: '10px 14px', marginBottom: 14, borderRadius: 12,
            background: 'rgba(255,149,0,0.1)', border: '1px solid rgba(255,149,0,0.2)',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <span style={{ fontSize: 16 }}>🔒</span>
            <span style={{ fontSize: 12, color: '#FF9500', fontWeight: 500 }}>安全模式：每笔还款均需独立生物识别验证</span>
          </div>

          {/* Cards to confirm */}
          {CARDS.map((c, i) => {
            const isConfirming = confirmIdx === i && !verified.includes(i)
            const isDone = verified.includes(i)
            return (
              <div key={i} style={{
                marginBottom: 12, borderRadius: 16, overflow: 'hidden',
                background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                border: isConfirming ? '2px solid #007AFF' : isDone ? '2px solid #34C759' : '1px solid #e5e5ea',
                transition: 'all 0.3s',
              }}>
                <div style={{
                  background: `linear-gradient(135deg, ${c.color}, ${c.color}CC)`,
                  padding: '14px 16px', color: '#fff',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: 13, opacity: 0.8 }}>{c.bank}</div>
                      <div style={{ fontSize: 18, fontWeight: 600, fontFamily: 'monospace', letterSpacing: 2 }}>**** {c.last4}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 11, opacity: 0.7 }}>还款金额</div>
                      <div style={{ fontSize: 22, fontWeight: 700 }}>¥{c.bill.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
                <div style={{ padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: '#8e8e93' }}>到期: {c.due} · 余额宝扣款</span>
                  {isDone && <span style={{ fontSize: 13, color: '#34C759', fontWeight: 600 }}>✓ 已验证并还款</span>}
                  {isConfirming && !verifying && <span style={{ fontSize: 13, color: '#007AFF', fontWeight: 600 }}>待验证 →</span>}
                  {isConfirming && verifying && <span style={{ fontSize: 13, color: '#FF9500', fontWeight: 600 }}>验证中...</span>}
                  {!isDone && !isConfirming && <span style={{ fontSize: 13, color: '#c7c7cc' }}>等待中</span>}
                </div>
              </div>
            )
          })}

          {/* Fingerprint verification overlay */}
          {verifying && (
            <div style={{
              margin: '16px 0', padding: 24, textAlign: 'center',
              background: 'rgba(0,122,255,0.04)', borderRadius: 20,
              border: '1px solid rgba(0,122,255,0.15)',
            }}>
              <div style={{
                width: 64, height: 64, margin: '0 auto 12px', borderRadius: '50%',
                background: 'rgba(0,122,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                animation: 'scanPulse 1s infinite',
              }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#007AFF" strokeWidth="1.5">
                  <path d="M12 10V8a2 2 0 114 0v4a8 8 0 01-16 0v-1"/><path d="M18.5 8a6.5 6.5 0 00-13 0v4a6.5 6.5 0 0013 0V8z" opacity="0.3"/><path d="M12 12v4"/>
                </svg>
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#007AFF' }}>请验证指纹</div>
              <div style={{ fontSize: 12, color: '#8e8e93', marginTop: 4 }}>
                确认向{CARDS[confirmIdx]?.bank}还款 ¥{CARDS[confirmIdx]?.bill.toLocaleString()}
              </div>
            </div>
          )}

          {/* Audit log */}
          {showLog && (
            <div style={{
              marginTop: 12, padding: '14px 16px', borderRadius: 16,
              background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
              border: '1px solid #e5e5ea',
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1c1c1e', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                📋 操作审计日志
              </div>
              {[
                { time: '09:41:12', action: 'Siri 意图识别', detail: '"帮我还信用卡"', status: '✓' },
                { time: '09:41:14', action: 'Agent 账单查询', detail: '查询 2 张卡账单', status: '✓' },
                { time: '09:41:18', action: '指纹验证 #1', detail: '招行 8821 · ¥5,230', status: '✓' },
                { time: '09:41:22', action: '还款执行 #1', detail: '余额宝→招行 成功', status: '✓' },
                { time: '09:41:26', action: '指纹验证 #2', detail: '工行 6655 · ¥3,450', status: '✓' },
                { time: '09:41:30', action: '还款执行 #2', detail: '余额宝→工行 成功', status: '✓' },
              ].map((log, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 8, padding: '6px 0',
                  borderBottom: i < 5 ? '1px solid #f2f2f7' : 'none',
                  fontSize: 11, animation: 'fadeSlideIn 0.3s ease',
                  animationDelay: `${i * 0.1}s`, animationFillMode: 'both',
                }}>
                  <span style={{ color: '#8e8e93', fontFamily: 'monospace', minWidth: 56 }}>{log.time}</span>
                  <span style={{ color: '#1c1c1e', fontWeight: 500, minWidth: 80 }}>{log.action}</span>
                  <span style={{ color: '#8e8e93', flex: 1 }}>{log.detail}</span>
                  <span style={{ color: '#34C759' }}>{log.status}</span>
                </div>
              ))}
            </div>
          )}

          {allDone && (
            <div style={{
              marginTop: 14, padding: '14px 0', textAlign: 'center',
              background: 'rgba(52,199,89,0.1)', borderRadius: 14,
              fontSize: 14, fontWeight: 600, color: '#34C759',
              border: '1px solid rgba(52,199,89,0.2)',
            }}>
              🎉 全部安全还款完成 · 操作已记录
            </div>
          )}
        </div>

        <style>{`
          @keyframes scanPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(0,122,255,0.2); } 50% { box-shadow: 0 0 0 16px rgba(0,122,255,0); } }
          @keyframes fadeSlideIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        `}</style>
      </div>
    )
  }

  return (
    <>
      <NavBar />
      <div className="main-content">
        <div className="page-container">
          <div className="demo-panel">
            <IPhoneFrame>{renderScreen()}</IPhoneFrame>
          </div>
          <div className="control-panel">
            <div className="story-title">STORY 3</div>
            <div className="story-desc">每笔还款<br/>都需要安全确认</div>
            <div style={{ margin: '20px 0' }}>
              <button className={`play-btn ${playing ? 'playing' : ''}`} onClick={playing ? reset : playDemo}>
                {playing ? '⏸' : '▶'}
              </button>
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>
              {playing ? '演示进行中...' : '点击播放按钮开始演示'}
            </div>
            <div className="step-indicator">
              {STEPS.map((_, i) => <div key={i} className={`step-dot ${i === step ? 'active' : i < step ? 'done' : ''}`} />)}
            </div>
            <div className={`step-label ${step >= 0 ? 'active' : ''}`}>
              {STEPS[step]?.label}<br />
              <span style={{ fontSize: 12, opacity: 0.6 }}>{STEPS[step]?.desc}</span>
            </div>
            <div style={{
              marginTop: 24, padding: '16px 20px', borderRadius: 16,
              background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', maxWidth: 280,
            }}>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 8, fontWeight: 500 }}>📖 User Story 3</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
                作为注重安全的用户，我希望每笔还款操作都需要我明确确认，以便我对资金安全放心。
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
