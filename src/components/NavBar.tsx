'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function NavBar() {
  const pathname = usePathname()
  const links = [
    { href: '/', label: '首页' },
    { href: '/story1', label: 'Story 1 · 一句话还款' },
    { href: '/story2', label: 'Story 2 · 智能优化' },
    { href: '/story3', label: 'Story 3 · 安全确认' },
    { href: '/story4', label: 'Story 4 · 智能用卡' },
  ]
  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <div className="logo">🐜</div>
        <h2>Smart Card Hub</h2>
      </div>
      <div className="sidebar-links">
        {links.map(l => (
          <Link key={l.href} href={l.href} className={`sidebar-link ${pathname === l.href ? 'active' : ''}`}>
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
