import CreateForm from '@/components/CreateForm';
import Link from 'next/link';

export const metadata = {
  title: '创建时光胶囊 — 写给高考后的自己',
};

export default function CreatePage() {
  return (
    <div
      className="min-h-screen"
      style={{ background: 'linear-gradient(180deg, #fff8f0 0%, #fdf6e3 100%)' }}
    >
      {/* 顶部导航 */}
      <div className="flex items-center px-4 pt-5 pb-2">
        <Link href="/" className="text-sm transition-colors" style={{ color: 'rgba(194,87,10,0.6)' }}>
          ← 返回
        </Link>
        <h1
          className="flex-1 text-center text-lg font-bold"
          style={{ fontFamily: 'var(--font-zcool), serif', color: '#c2570a' }}
        >
          封存时光胶囊
        </h1>
        <div className="w-10" />
      </div>

      <p className="text-center text-xs mb-2" style={{ color: 'rgba(194,87,10,0.45)' }}>
        写下你想对高考后的自己说的话
      </p>

      <CreateForm />
    </div>
  );
}
