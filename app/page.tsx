import Link from 'next/link';
import StarBackground from '@/components/StarBackground';
import LanternFloat from '@/components/LanternFloat';
import TipModal from '@/components/TipModal';

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1a0a2e 0%, #0d0520 60%, #1a0a2e 100%)' }}>
      <StarBackground />
      <LanternFloat count={3} />

      <main className="relative z-10 flex flex-col items-center text-center px-6 py-16 max-w-lg mx-auto">
        {/* 顶部装饰 */}
        <div className="text-5xl mb-6 select-none">🏮</div>

        {/* 主标题 */}
        <h1
          className="text-4xl sm:text-5xl font-bold mb-4 leading-tight"
          style={{
            fontFamily: 'var(--font-zcool), serif',
            color: '#f5c842',
            textShadow: '0 0 30px rgba(245,200,66,0.4)',
          }}
        >
          高考时光胶囊
        </h1>

        <p className="text-lg sm:text-xl mb-3" style={{ color: '#ffd4a8' }}>
          写给高考后的自己
        </p>

        <p className="text-sm sm:text-base leading-relaxed mb-10" style={{ color: 'rgba(255,212,168,0.7)' }}>
          在高考前，封存一段话或一张照片<br />
          高考结束后，它会为你悄悄打开<br />
          <span style={{ color: 'rgba(255,212,168,0.5)' }}>就像一封写给未来自己的信</span>
        </p>

        {/* CTA */}
        <Link
          href="/create"
          className="inline-block w-full max-w-xs py-4 px-8 rounded-full text-lg font-semibold transition-all duration-200 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #f97316, #f5c842)',
            color: '#1a0a2e',
            boxShadow: '0 4px 24px rgba(249,115,22,0.4)',
          }}
        >
          封存我的时光胶囊
        </Link>

        <p className="mt-4 text-xs" style={{ color: 'rgba(255,212,168,0.4)' }}>
          免费 · 无需注册 · 永久保存
        </p>

        {/* 特性说明 */}
        <div className="mt-12 grid grid-cols-3 gap-4 w-full max-w-xs">
          {[
            { icon: '✍️', label: '写下心声' },
            { icon: '🔒', label: '封存等待' },
            { icon: '🎉', label: '高考后开启' },
          ].map(({ icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-2xl">{icon}</span>
              <span className="text-xs" style={{ color: 'rgba(255,212,168,0.6)' }}>{label}</span>
            </div>
          ))}
        </div>
      </main>

      {/* 页脚 */}
      <footer className="relative z-10 pb-8 text-center">
        <TipModal trigger={
          <button className="text-xs transition-colors" style={{ color: 'rgba(255,212,168,0.35)' }}>
            支持作者 ☕
          </button>
        } />
      </footer>
    </div>
  );
}
