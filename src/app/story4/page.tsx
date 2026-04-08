'use client'
import { useState, useEffect, useRef } from 'react'
import IPhoneFrame from '@/components/IPhoneFrame'
import HomeScreen from '@/components/HomeScreen'
import NavBar from '@/components/NavBar'

const STEPS = [
  { label: 'iPhone 主屏', desc: '用户在 iPhone 15 主屏幕' },
  { label: '打开携程', desc: '用户在携程上预订上海→东京机酒' },
  { label: '订单确认页', desc: '即将支付 ¥4,800 机酒套餐' },
  { label: 'Agent 主动介入', desc: '检测到航旅消费，开始分析用卡权益' },
  { label: '智能用卡推荐', desc: '发现渣打小绿卡里程倍率最高（15元/里）' },
  { label: '权益发现', desc: '发现已有 128,000 里程，可兑换本次行程' },
  { label: '用户确认', desc: '用户选择里程兑换而非现金支付' },
  { label: '跨 APP 跳转', desc: 'Deep Link 跳转至渣打银行里程兑换页' },
  { label: '兑换完成', desc: '里程兑换成功，节省 ¥4,800' },
]

export default function Story4() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const timerRef = useRef<any>(null)

  const reset = () => {
    setStep(0); setPlaying(false);
    if (timerRef.current) clearTimeout(timerRef.current)
  }

  const advance = (nextStep: number, delay: number) => {
    timerRef.current = setTimeout(() => setStep(nextStep), delay)
  }

  const playDemo = () => {
    reset(); setPlaying(true); setStep(0)
    // Chain of steps with timing
    const delays = [1500, 2000, 2000, 2000, 2200, 2200, 2000, 2500, 2500]
    let total = 0
    delays.forEach((d, i) => {
      total += d
      const s = i + 1
      setTimeout(() => {
        setStep(s)
        if (s === delays.length) setPlaying(false)
      }, total)
    })
  }

  useEffect(() => { return () => { if (timerRef.current) clearTimeout(timerRef.current) } }, [])

  const renderScreen = () => {
    // Step 0: Home screen
    if (step === 0) return <HomeScreen onAppTap={() => {}} />

    // Steps 1-2: Ctrip app
    if (step <= 2) {
      return (
        <div style={{ width: '100%', height: '100%', background: '#f5f5f5', display: 'flex', flexDirection: 'column', paddingTop: 54 }}>
          {/* Ctrip header */}
          <div style={{ background: '#0086F9', padding: '14px 20px', color: '#fff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 20 }}>✈️</span>
              <span style={{ fontSize: 16, fontWeight: 600 }}>携程旅行</span>
            </div>
          </div>

          <div style={{ flex: 1, padding: 16, overflowY: 'auto' }}>
            {/* Flight card */}
            <div style={{ background: '#fff', borderRadius: 16, padding: 16, marginBottom: 12, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 12, color: '#999', marginBottom: 8 }}>去程 · 4月25日 周五</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 24, fontWeight: 700, color: '#1a1a1a' }}>PVG</div>
                  <div style={{ fontSize: 11, color: '#999' }}>上海浦东</div>
                  <div style={{ fontSize: 13, color: '#333', marginTop: 2 }}>08:30</div>
                </div>
                <div style={{ flex: 1, textAlign: 'center', position: 'relative', padding: '0 12px' }}>
                  <div style={{ height: 1, background: '#ddd', margin: '0 8px' }} />
                  <div style={{ fontSize: 11, color: '#999', marginTop: 4 }}>3h 15min · 直飞</div>
                  <div style={{ fontSize: 10, color: '#0086F9' }}>全日空 NH920</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 24, fontWeight: 700, color: '#1a1a1a' }}>NRT</div>
                  <div style={{ fontSize: 11, color: '#999' }}>东京成田</div>
                  <div style={{ fontSize: 13, color: '#333', marginTop: 2 }}>11:45</div>
                </div>
              </div>
            </div>

            {/* Hotel card */}
            <div style={{ background: '#fff', borderRadius: 16, padding: 16, marginBottom: 12, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 12, color: '#999', marginBottom: 8 }}>酒店 · 4月25日-27日 共2晚</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#1a1a1a' }}>新宿华盛顿酒店</div>
              <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>📍 新宿区西新宿 · 距新宿站步行5分钟</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
                <span style={{ background: '#0086F9', color: '#fff', fontSize: 11, padding: '2px 8px', borderRadius: 4 }}>4.6分</span>
                <span style={{ fontSize: 11, color: '#999' }}>超棒 · 含早餐</span>
              </div>
            </div>

            {/* Price summary - step 2 shows pay button */}
            {step >= 2 && (
              <div style={{ background: '#fff', borderRadius: 16, padding: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                  <span style={{ color: '#666' }}>机票（往返 x1）</span><span style={{ color: '#333' }}>¥2,800</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13 }}>
                  <span style={{ color: '#666' }}>酒店（2晚）</span><span style={{ color: '#333' }}>¥2,000</span>
                </div>
                <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: '#666' }}>总计</span>
                  <span style={{ fontSize: 22, fontWeight: 700, color: '#FF6600' }}>¥4,800</span>
                </div>
                <div style={{ marginTop: 12, background: '#FF6600', borderRadius: 12, padding: '12px 0', textAlign: 'center', color: '#fff', fontSize: 15, fontWeight: 600 }}>
                  立即支付
                </div>
              </div>
            )}
          </div>
        </div>
      )
    }

    // Steps 3-6: Agent intervention screen
    if (step <= 6) {
      return (
        <div style={{ width: '100%', height: '100%', background: 'linear-gradient(180deg, #1a1a3e 0%, #0d1f35 50%, #111 100%)', display: 'flex', flexDirection: 'column', paddingTop: 60 }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 20px', gap: 10, overflowY: 'auto' }}>
            {/* Agent header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,#1677FF,#34C759)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🐜</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>蚂蚁信用卡管家</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>检测到航旅消费场景</div>
              </div>
            </div>

            {/* Scene detection */}
            {step >= 3 && (
              <div style={{ width: '100%', background: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: '12px 14px', border: '1px solid rgba(255,255,255,0.08)', animation: 'fadeIn 0.4s' }}>
                <div style={{ fontSize: 12, color: 'rgba(255,149,0,0.9)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
                  ✈️ 检测到携程航旅订单 · ¥4,800
                </div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
                  正在分析您所有信用卡的航空里程权益...
                </div>
              </div>
            )}

            {/* Card comparison */}
            {step >= 4 && (
              <div style={{ width: '100%', background: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: '12px 14px', border: '1px solid rgba(255,255,255,0.08)', animation: 'fadeIn 0.4s' }}>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 10 }}>🏆 航空里程权益对比</div>
                {[
                  { bank: '渣打银行', card: '臻程·小绿卡', rate: '15元/里', miles: '128,000里', color: '#00A550', best: true },
                  { bank: '招商银行', card: '白金卡', rate: '20元/里', miles: '12,800里', color: '#C41230', best: false },
                  { bank: '工商银行', card: '星座卡', rate: '无里程', miles: '-', color: '#1A3C6E', best: false },
                ].map((c, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', marginBottom: 4,
                    background: c.best ? 'rgba(0,165,80,0.12)' : 'rgba(255,255,255,0.03)',
                    borderRadius: 10, borderLeft: `3px solid ${c.color}`,
                    border: c.best ? '1px solid rgba(0,165,80,0.3)' : 'none',
                    animation: 'fadeSlide 0.3s ease', animationDelay: `${i * 0.15}s`, animationFillMode: 'both',
                  }}>
                    {c.best && <span style={{ fontSize: 10, background: '#00A550', color: '#fff', padding: '1px 6px', borderRadius: 4, fontWeight: 600 }}>最优</span>}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, color: '#fff', fontWeight: 500 }}>{c.bank} · {c.card}</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{c.rate} · 已累积 {c.miles}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Mileage discovery */}
            {step >= 5 && (
              <div style={{
                width: '100%', padding: '14px', borderRadius: 16,
                background: 'linear-gradient(135deg, rgba(0,165,80,0.12), rgba(0,165,80,0.05))',
                border: '1px solid rgba(0,165,80,0.25)', animation: 'fadeIn 0.4s',
              }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#34C759', marginBottom: 8 }}>
                  🎉 发现可用里程！
                </div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
                  您的渣打小绿卡已累积 <b style={{ color: '#34C759' }}>128,000</b> 航空里程，本次上海→东京往返机酒仅需 <b style={{ color: '#34C759' }}>96,000</b> 里程即可兑换。
                </div>
                <div style={{ marginTop: 10, padding: '8px 12px', background: 'rgba(0,0,0,0.2)', borderRadius: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                    <span style={{ color: 'rgba(255,255,255,0.5)' }}>现金支付</span>
                    <span style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'line-through' }}>¥4,800</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                    <span style={{ color: '#34C759', fontWeight: 600 }}>里程兑换</span>
                    <span style={{ color: '#34C759', fontWeight: 600 }}>96,000里程 (剩余32,000)</span>
                  </div>
                  <div style={{ textAlign: 'center', marginTop: 8, fontSize: 18, fontWeight: 700, color: '#34C759' }}>
                    节省 ¥4,800
                  </div>
                </div>
              </div>
            )}

            {/* Choice buttons */}
            {step === 6 && (
              <div style={{ width: '100%', display: 'flex', gap: 8, animation: 'fadeIn 0.3s' }}>
                <div style={{ flex: 1, padding: '12px 0', textAlign: 'center', background: 'rgba(255,255,255,0.08)', borderRadius: 14, fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
                  仍用现金 ¥4,800
                </div>
                <div style={{ flex: 1, padding: '12px 0', textAlign: 'center', background: '#00A550', borderRadius: 14, fontSize: 13, fontWeight: 600, color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}>
                  ✨ 里程兑换
                </div>
              </div>
            )}
          </div>
          <style>{`
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            @keyframes fadeSlide { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
          `}</style>
        </div>
      )
    }

    // Steps 7-8: Cross-app jump to SCB
    return (
      <div style={{ width: '100%', height: '100%', background: '#f5f5f5', display: 'flex', flexDirection: 'column', paddingTop: 54 }}>
        {/* SCB header */}
        <div style={{ background: '#00A550', padding: '14px 20px', color: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700 }}>SC</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>渣打银行</div>
              <div style={{ fontSize: 10, opacity: 0.8 }}>里程兑换中心</div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, padding: 16, overflowY: 'auto' }}>
          {/* Mileage balance */}
          <div style={{ background: 'linear-gradient(135deg, #00A550, #008040)', borderRadius: 20, padding: 20, color: '#fff', marginBottom: 16 }}>
            <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 4 }}>臻程·小绿卡 里程余额</div>
            <div style={{ fontSize: 36, fontWeight: 700 }}>{step >= 8 ? '32,000' : '128,000'}</div>
            <div style={{ fontSize: 12, opacity: 0.6, marginTop: 4 }}>航空里程</div>
          </div>

          {/* Redemption order */}
          <div style={{ background: '#fff', borderRadius: 16, padding: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: 12 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1a1a1a', marginBottom: 12 }}>
              {step >= 8 ? '✅ 兑换成功' : '确认里程兑换'}
            </div>
            <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 10 }}>
              {[
                { label: '航班', value: 'NH920 上海PVG→东京NRT（往返）' },
                { label: '酒店', value: '新宿华盛顿酒店 · 2晚' },
                { label: '扣除里程', value: '96,000 里程' },
                { label: '剩余里程', value: '32,000 里程' },
                { label: '节省金额', value: '¥4,800' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: i < 4 ? '1px solid #f8f8f8' : 'none' }}>
                  <span style={{ fontSize: 13, color: '#999' }}>{item.label}</span>
                  <span style={{ fontSize: 13, color: i === 4 ? '#00A550' : '#333', fontWeight: i === 4 ? 600 : 400 }}>{item.value}</span>
                </div>
              ))}
            </div>

            {step === 7 && (
              <div style={{ marginTop: 14, background: '#00A550', borderRadius: 12, padding: '13px 0', textAlign: 'center', color: '#fff', fontSize: 15, fontWeight: 600 }}>
                🔒 确认兑换
              </div>
            )}

            {step >= 8 && (
              <div style={{ marginTop: 14, padding: '14px 0', textAlign: 'center', background: 'rgba(0,165,80,0.08)', borderRadius: 12, border: '1px solid rgba(0,165,80,0.2)' }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#00A550' }}>🎉 兑换成功！</div>
                <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>已为您节省 ¥4,800 · 祝旅途愉快</div>
              </div>
            )}
          </div>

          {/* Trace from Smart Card Hub */}
          {step >= 8 && (
            <div style={{ background: '#fff', borderRadius: 16, padding: '12px 16px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: '#1677FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🐜</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: '#1677FF', fontWeight: 500 }}>来自蚂蚁信用卡管家</div>
                <div style={{ fontSize: 11, color: '#999' }}>场景识别 → 用卡推荐 → 里程发现 → 跨APP兑换</div>
              </div>
            </div>
          )}
        </div>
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
            <div className="story-title">STORY 4</div>
            <div className="story-desc">消费场景智能用卡<br/>里程发现与跨APP兑换</div>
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
              background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', maxWidth: 300,
            }}>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 8, fontWeight: 500 }}>📖 User Story 4</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
                作为一个经常出差的商旅用户，我在携程上订机酒时，希望 Agent 能自动识别场景并推荐里程权益最高的卡，发现已有足够里程时主动提示兑换，跳转到银行 APP 完成操作。这样我就不会错过任何省钱机会。
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
