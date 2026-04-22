import type { CapsuleRow } from '@/lib/supabase';
import { UNLOCK_LABELS, type UnlockType } from '@/lib/unlock-dates';
import CountdownTimer from './CountdownTimer';

export default function CapsuleLocked({
  capsule,
  unlockAt,
  onUnlocked,
}: {
  capsule: CapsuleRow;
  unlockAt: Date;
  onUnlocked: () => void;
}) {
  return (
    <div className="flex flex-col items-center text-center px-6 py-12 max-w-sm mx-auto">
      {/* 封存信封图标 */}
      <div className="mb-6 relative">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center text-5xl"
          style={{
            background: 'rgba(245,200,66,0.1)',
            border: '2px solid rgba(245,200,66,0.3)',
            boxShadow: '0 0 40px rgba(245,200,66,0.15)',
          }}
        >
          🔒
        </div>
      </div>

      <p className="text-sm mb-1" style={{ color: 'rgba(245,200,66,0.6)' }}>来自</p>
      <h2
        className="text-2xl font-bold mb-2"
        style={{ fontFamily: 'var(--font-zcool), serif', color: '#f5c842' }}
      >
        {capsule.author_name}
      </h2>
      <p className="text-sm mb-1" style={{ color: 'rgba(255,212,168,0.5)' }}>的时光胶囊</p>

      <div
        className="mt-4 mb-8 px-4 py-2 rounded-full text-xs"
        style={{
          background: 'rgba(249,115,22,0.15)',
          border: '1px solid rgba(249,115,22,0.3)',
          color: '#ffb870',
        }}
      >
        {UNLOCK_LABELS[capsule.unlock_type as UnlockType]}开启
      </div>

      <p className="text-sm mb-6" style={{ color: 'rgba(255,212,168,0.5)' }}>距离开启还有</p>
      <CountdownTimer unlockAt={unlockAt} onUnlocked={onUnlocked} />

      <p className="mt-8 text-xs leading-relaxed" style={{ color: 'rgba(255,212,168,0.35)' }}>
        这个胶囊正在等待它的主人<br />
        高考加油，你一定可以的 ✨
      </p>
    </div>
  );
}
