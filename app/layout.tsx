import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '张柳摄影作品集 | Zhang Liu Photography',
  description: '张柳的个人摄影作品集，记录人、地方与日常中的微小瞬间。',
  openGraph: { title: '张柳摄影作品集', description: '在日常经过之前，先把它看清楚。', images: ['/og.png'] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
