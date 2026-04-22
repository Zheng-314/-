import type { Metadata } from 'next';
import { Noto_Sans_SC, ZCOOL_XiaoWei } from 'next/font/google';
import './globals.css';

const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto',
  display: 'swap',
});

const zcoolXiaoWei = ZCOOL_XiaoWei({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-zcool',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000'),
  title: '高考时光胶囊 — 写给未来的自己',
  description: '在高考前封存一段话，高考后为自己打开。写下你想对未来自己说的话。',
  openGraph: {
    title: '高考时光胶囊 — 写给未来的自己',
    description: '在高考前封存一段话，高考后为自己打开。',
    images: [{ url: '/og-default.png', width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className={`${notoSansSC.variable} ${zcoolXiaoWei.variable} h-full`}>
      <body className="min-h-full flex flex-col" style={{ fontFamily: 'var(--font-noto), sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
