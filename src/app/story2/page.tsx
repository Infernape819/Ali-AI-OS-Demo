'use client'
import { useState, useEffect, useRef } from 'react'
import IPhoneFrame from '@/components/IPhoneFrame'
import HomeScreen from '@/components/HomeScreen'
import NavBar from '@/components/NavBar'

const CARDS = [
  { bank: '招商银行', last4: '8821', bill: 5230, due: '04-15', rate: '0.05%/日', color: '#C41230', priority: 1 },
  { bank: '广发银行', last4: '3377', bill: 8900, due: '04-18', rate: '0.04%/日', color: '#9B1B30', priority: 3 },
  { bank: '工商银行', last4: '6655', bill: 3450, due: '04-20', rate: '0.045%/日', color: '#1A3C6E', priority: 2 },
]

const STEPS = [
  { label: 'iPhone 主屏', desc: '用户在 iPhone 15 主屏幕' },
  { label: '唤起 Siri', desc: '"帮我用最省钱的方式还信用卡"' },
  { label: 'Agent 分析', desc: 'Agent 查询账单并分析各卡利率' },
  { label: '智能排序', desc: '按利率从高到低排列还款顺序' },
  { label: '展示优化方案', desc: '对比默认 vs 优化方案的利息差额' },
  { label: '确认执行', desc: '用户确认优化方案并执行' },
  { label: '完成', desc: '优化还款完成，节省 ¥47 利息' },
]

export default function Story2() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const timerRef = useRef<any>(null)
  const [typedText, setTypedText] = useState('')
  const [showAnalysis, setShowAnalysis] = useState(false)
  const [showSort, setShowSort] = useState(false)
  const [showComparison, setShowComparison] = useState(false)
  const [allDone, setAllDone] = useState(false)

  const reset = () => {
    setStep(0); setPlaying(false); setTypedText('');
    setShowAnalysis(false); setShowSort(false); setShowComparison(false); setAllDone(false);
    if (timerRef.current) clearTimeout(timerRef.current)
  }

  const playDemo = () => {
    reset(); setPlaying(true); setStep(0)
    timerRef.current = setTimeout(() => {
      setStep(1)
      const text = '帮我用最省钱的方式还信用卡'
      let i = 0
      const iv = setInterval(() => {
        setTypedText(text.slice(0, i + 1)); i++
        if (i >= text.length) {
          clearInterval(iv)
          timerRef.current = setTimeout(() => {
            setStep(2); setShowAnalysis(true)
            timerRef.current = setTimeout(() => {
              setStep(3); setShowSort(true)
              timerRef.current = setTimeout(() => {
                setStep(4); setShowComparison(true)
                timerRef.current = setTimeout(() => {
                  setStep(5)
                  timerRef.current = setTimeout(() => {
                    setStep(6); setAllDone(true); setPlaying(false)
                  }, 2000)
                }, 2500)
              }, 2000)
            }, 2000)
          }, 1500)
        }
      }, 100)
    }, 1500)
  }

  useEffect(() => { return () => { if (timerRef.current) clearTimeout(timerRef.current) } }, [])

  const sortedCards = [...CARDS].sort((a, b) => {
    const rateA = parseFloat(a.rate); const rateB = parseFloat(b.rate)
    return rateB - rateA
  })

  const renderScreen = () => {
    if (step === 0) return <HomeScreen onAppTap={() => {}} />
    return (
      <div style={{
        width: '100%', height: '100%',
        background: 'linear-gradient(180deg, #1a1a3e 0%, #0d1f35 50%, #111 100%)',
        display: 'flex', flexDirection: 'column', paddingTop: 60,
      }}>
        {step >= 1 && step <= 2 && (
          <div style={{
            position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
            width: 300, height: 300, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(120,80,255,0.25) 0%, transparent 70%)',
          }} />
        )}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 24px', gap: 12, overflowY: 'auto' }}>
          {step >= 1 && (
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'linear-gradient(135deg, #7B61FF, #FF6B6B, #4ECDC4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 12,
            }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/></svg>
              </div>
            </div>
          )}
          {step >= 1 && (
            <div style={{ fontSize: 18, fontWeight: 300, color: '#fff', textAlign: 'center' }}>
              "{typedText}{step === 1 && typedText.length < 14 ? '|' : ''}"
            </div>
          )}

          {step >= 2 && (
            <div style={{
              width: '100%', background: 'rgba(255,255,255,0.06)',
              borderRadius: 18, padding: '14px 16px', border: '1px solid rgba(255,255,255,0.08)',
            }}>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>🐜</span> 蚂蚁信用卡管家 · 智能分析
              </div>

              {showAnalysis && !showSort && (
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
                  📊 正在分析 3 张卡的利率和到期情况...
                </div>
              )}

              {showSort && (
                <>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', marginBottom: 10 }}>
                    🧠 已按利率从高到低优化还款顺序：
                  </div>
                  {sortedCards.map((c, i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      padding: '8px 10px', marginBottom: 4,
                      background: i === 0 ? 'rgba(255,59,48,0.1)' : 'rgba(255,255,255,0.03)',
                      borderRadius: 10, borderLeft: `3px solid ${c.color}`,
                      animation: 'fadeSlideIn 0.3s ease',
                      animationDelay: `${i * 0.15}s`, animationFillMode: 'both',
                    }}>
                      <div style={{
                        width: 22, height: 22, borderRadius: '50%',
                        background: i === 0 ? 'rgba(255,59,48,0.2)' : 'rgba(255,255,255,0.08)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 700, color: i === 0 ? '#FF3B30' : 'rgba(255,255,255,0.4)',
                      }}>
                        {i + 1}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>{c.bank} ({c.last4})</div>
                        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>日利率 {c.rate} · 到期 {c.due}</div>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>¥{c.bill.toLocaleString()}</div>
                    </div>
                  ))}
                </>
              )}

              {showComparison && (
                <div style={{
                  marginTop: 12, padding: '12px 14px',
                  background: 'rgba(52,199,89,0.08)', borderRadius: 14,
                  border: '1px solid rgba(52,199,89,0.15)',
                }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#34C759', marginBottom: 8 }}>💰 优化方案 vs 默认方案</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                    <span style={{ color: 'rgba(255,255,255,0.5)' }}>默认（按到期日）</span>
                    <span style={{ color: 'rgba(255,255,255,0.6)' }}>利息 ¥127</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                    <span style={{ color: '#34C759', fontWeight: 600 }}>优化（按利率高→低）</span>
                    <span style={{ color: '#34C759', fontWeight: 600 }}>利息 ¥80</span>
                  </div>
                  <div style={{ marginTop: 8, textAlign: 'center', fontSize: 16, fontWeight: 700, color: '#34C759' }}>
                    可节省 ¥47
                  </div>
                </div>
              )}

              {step === 5 && (
                <div style={{
                  marginTop: 12, padding: '12px 0', textAlign: 'center',
                  background: '#007AFF', borderRadius: 14,
                  fontSize: 14, fontWeight: 600, color: '#fff',
                }}>
                  🔒 确认优化方案并还款
                </div>
              )}

              {allDone && (
                <div style={{
                  marginTop: 12, padding: '14px 0', textAlign: 'center',
                  background: 'rgba(52,199,89,0.15)', borderRadius: 14,
                  fontSize: 14, fontWeight: 600, color: '#34C759',
                  border: '1px solid rgba(52,199,89,0.3)',
                }}>
                  🎉 优化还款完成！节省利息 ¥47
                </div>
              )}
            </div>
          )}
        </div>
        <style>{`
          @keyframes fadeSlideIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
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
            <div className="story-title">STORY 2</div>
            <div className="story-desc">智能优化还款顺序<br/>先还利率最高的卡</div>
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
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 8, fontWeight: 500 }}>📖 User Story 2</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
                作为一个对财务敏感的用户，我希望 Agent 能帮我优化还款顺序（先还利率高的），以便我节省利息支出。
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
