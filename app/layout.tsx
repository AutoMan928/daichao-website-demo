import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '北京聚华兴联科技有限公司 - 专业橡胶制品制造商',
  description: '北京聚华兴联科技有限公司专注于高品质橡胶制品研发与生产，提供硅胶件、氟胶件、橡胶制品、灯具配件、门窗密封条等产品。',
  keywords: '橡胶制品,硅胶件,氟胶件,密封条,灯具配件,北京聚华兴联',
  authors: [{ name: '北京聚华兴联科技有限公司' }],
  creator: '北京聚华兴联科技有限公司',
  publisher: '北京聚华兴联科技有限公司',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://jhxl.cc',
    title: '北京聚华兴联科技有限公司 - 专业橡胶制品制造商',
    description: '高品质橡胶制品研发与生产',
    siteName: '北京聚华兴联科技有限公司',
  },
  twitter: {
    card: 'summary_large_image',
    title: '北京聚华兴联科技有限公司',
    description: '专业橡胶制品制造商',
  },
  verification: {
    google: '',
    yandex: '',
    yahoo: '',
    other: {
      'baidu-site-verification': '',
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
