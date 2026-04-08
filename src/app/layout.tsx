import './globals.css'

export const metadata = {
  title: 'Smart Card Hub - AI OS Demo',
  description: '蚂蚁信用卡管家 AI OS 时代产品 Demo',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
