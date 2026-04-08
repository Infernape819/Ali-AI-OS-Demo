'use client'
import { useState, useEffect, useRef } from 'react'
import IPhoneFrame from '@/components/IPhoneFrame'
import HomeScreen from '@/components/HomeScreen'
import NavBar from '@/components/NavBar'

const CARDS = [
  { bank: '招商银行', last4: '8821', bill: 5230, due: '04-15', color: '#C41230' },
  { bank: '工商银行', last4: '6655', bill: 3450, due: '04-20', color: '#1A3C6E' },
  { bank: '交通银行', last4: '2019', bill: 1880, due: '04-22', color: '#00529B' },
]

const STEPS = [
  { label: 'iPhone 主屏', desc: '用户在 iPhone 15 主屏幕' },
  { label: '唤起 Siri', desc: '"嘿 Siri，帮我把信用卡都还了"' },
  { label: 'Agent 查询账单', desc: 'Agent 调用账单查询 API 聚合多卡信息' },
  { label: '生成还款方案', desc: 'Agent 自动生成批量还款计划' },
  { label: '唤起确认页', desc: 'Deep Link 唤起 Smart Card Hub 确认界面' },
  { label: '执行还款', desc: '用户确认后批量执行还款' },
  { label: '还款完成', desc: '全部还款成功，返回结果' },
]

export default function Story1() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const timerRef = useRef<any>(null)
  const [typedText, setTypedText] = useState('')
  const [showCards, setShowCards] = useState(0)
  const [confirming, setConfirming] = useState(false)
  const [payingIdx, setPayingIdx] = useState(-1)
  const [allDone, setAllDone] = useState(false)

  const reset = () => {
    setStep(0); setPlaying(false); setTypedText(''); setShowCards(0);
    setConfirming(false); setPayingIdx(-1); setAllDone(false);
    if (timerRef.current) clearTimeout(timerRef.current)
  }

  const playDemo = () => {
    reset()
    setPlaying(true)
    setStep(0)

    // Step 0 → 1: Show home screen, then siri
    timerRef.current = setTimeout(() => {
      setStep(1)
      // Type text
      const text = '帮我把信用卡都还了'
      let i = 0
      const typeInterval = setInterval(() => {
        setTypedText(text.slice(0, i + 1))
        i++
        if (i >= text.length) {
          clearInterval(typeInterval)
          // Step 1 → 2: Agent queries
          timerRef.current = setTimeout(() => {
            setStep(2)
            // Show cards one by one
            setTimeout(() => setShowCards(1), 400)
            setTimeout(() => setShowCards(2), 800)
            setTimeout(() => setShowCards(3), 1200)
            // Step 2 → 3: Generate plan
            timerRef.current = setTimeout(() => {
              setStep(3)
              // Step 3 → 4: Show confirm UI
              timerRef.current = setTimeout(() => {
                setStep(4)
                setConfirming(true)
                // Step 4 → 5: Execute
                timerRef.current = setTimeout(() => {
                  setStep(5)
                  setPayingIdx(0)
                  setTimeout(() => setPayingIdx(1), 800)
                  setTimeout(() => setPayingIdx(2), 1600)
                  // Step 5 → 6: Done
                  timerRef.current = setTimeout(() => {
                    setStep(6)
                    setAllDone(true)
                    setPlaying(false)
                  }, 2800)
                }, 1500)
              }, 2000)
            }, 1500)
          }, 1500)
        }
      }, 120)
    }, 1500)
  }

  useEffect(() => { return () => { if (timerRef.current) clearTimeout(timerRef.current) } }, [])

  const renderScreen = () => {
    if (step === 0) return <HomeScreen onAppTap={() => {}} />

    // Siri / Agent screens
    return (
      <div style={{
        width: '100%', height: '100%',
        background: 'linear-gradient(180deg, #1a1a3e 0%, #0d1f35 50%, #111 100%)',
        display: 'flex', flexDirection: 'column',
        paddingTop: 60, position: 'relative',
      }}>
        {/* Siri glow */}
        {step >= 1 && step <= 2 && (
          <div style={{
            position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
            width: 300, height: 300, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(120,80,255,0.25) 0%, rgba(50,120,255,0.15) 40%, transparent 70%)',
            animation: 'pulse 3s infinite',
          }} />
        )}

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 24px', gap: 16 }}>
          {/* Siri indicator */}
          {step >= 1 && (
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'linear-gradient(135deg, #7B61FF, #FF6B6B, #4ECDC4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              animation: step <= 2 ? 'pulse 2s infinite' : 'none',
              marginTop: 20, marginBottom: 12,
            }}>
              <div style={{ width: 50, height: 50, borderRadius: '50%', background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>
              </div>
            </div>
          )}

          {/* User text */}
          {step >= 1 && (
            <div style={{
              fontSize: 22, fontWeight: 300, color: '#fff', textAlign: 'center',
              minHeight: 30, transition: 'opacity 0.3s',
              opacity: step >= 1 ? 1 : 0,
            }}>
              "{typedText}{step === 1 && typedText.length < 9 ? '|' : ''}"
            </div>
          )}

          {/* Agent response */}
          {step >= 2 && (
            <div style={{
              width: '100%', marginTop: 16,
              background: 'rgba(255,255,255,0.06)',
              borderRadius: 20, padding: '16px 18px',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 14 }}>🐜</span> 蚂蚁信用卡管家
              </div>

              {step === 2 && <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 12 }}>正在查询您的信用卡账单...</div>}
              {step >= 3 && <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 12 }}>已查询到 3 张待还信用卡：</div>}

              {/* Card list */}
              {[...Array(showCards)].map((_, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '10px 12px', marginBottom: 6,
                  background: 'rgba(255,255,255,0.04)', borderRadius: 12,
                  borderLeft: `3px solid ${CARDS[i].color}`,
                  animation: 'fadeSlideIn 0.3s ease',
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>{CARDS[i].bank} ({CARDS[i].last4})</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>到期: {CARDS[i].due}</div>
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: '#fff' }}>¥{CARDS[i].bill.toLocaleString()}</div>
                  {payingIdx >= i && step >= 5 && (
                    <div style={{ fontSize: 14, color: payingIdx > i || allDone ? '#34C759' : '#FF9500' }}>
                      {payingIdx > i || allDone ? '✓' : '...'}
                    </div>
                  )}
                </div>
              ))}

              {/* Total */}
              {step >= 3 && showCards >= 3 && (
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  marginTop: 10, paddingTop: 10,
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                }}>
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>合计</span>
                  <span style={{ fontSize: 20, fontWeight: 700, color: '#007AFF' }}>¥10,560</span>
                </div>
              )}

              {/* Plan info */}
              {step >= 3 && step < 5 && (
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 10 }}>
                  💡 建议使用余额宝（¥28,450）按到期日顺序还款
                </div>
              )}

              {/* Confirm button */}
              {step === 4 && confirming && (
                <div style={{
                  marginTop: 14, padding: '12px 0', textAlign: 'center',
                  background: '#007AFF', borderRadius: 14,
                  fontSize: 15, fontWeight: 600, color: '#fff',
                  animation: 'fadeSlideIn 0.3s ease',
                }}>
                  🔒 指纹确认并还款
                </div>
              )}

              {/* Done */}
              {allDone && (
                <div style={{
                  marginTop: 14, padding: '14px 0', textAlign: 'center',
                  background: 'rgba(52,199,89,0.15)', borderRadius: 14,
                  fontSize: 15, fontWeight: 600, color: '#34C759',
                  border: '1px solid rgba(52,199,89,0.3)',
                }}>
                  🎉 全部还款成功！共计 ¥10,560
                </div>
              )}
            </div>
          )}
        </div>

        <style>{`
          @keyframes fadeSlideIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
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
            <div className="story-title">STORY 1</div>
            <div className="story-desc">一句话还掉所有信用卡</div>

            <div style={{ margin: '20px 0' }}>
              <button className={`play-btn ${playing ? 'playing' : ''}`} onClick={playing ? reset : playDemo}>
                {playing ? '⏸' : '▶'}
              </button>
            </div>

            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>
              {playing ? '演示进行中...' : '点击播放按钮开始演示'}
            </div>

            <div className="step-indicator">
              {STEPS.map((_, i) => (
                <div key={i} className={`step-dot ${i === step ? 'active' : i < step ? 'done' : ''}`} />
              ))}
            </div>

            <div className={`step-label ${step >= 0 ? 'active' : ''}`}>
              {STEPS[step]?.label}
              <br />
              <span style={{ fontSize: 12, opacity: 0.6 }}>{STEPS[step]?.desc}</span>
            </div>

            <div style={{
              marginTop: 24, padding: '16px 20px', borderRadius: 16,
              background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
              maxWidth: 280,
            }}>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 8, fontWeight: 500 }}>
                📖 User Story 1
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
                作为一个持有多张信用卡的用户，我希望通过一句话还掉所有账单，以便我不用逐个登录银行 APP 操作。
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
