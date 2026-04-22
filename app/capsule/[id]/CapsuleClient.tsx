'use client';
import { useState } from 'react';
import type { CapsuleRow } from '@/lib/supabase';
import { getUnlockDate, isUnlocked, type UnlockType } from '@/lib/unlock-dates';
import StarBackground from '@/components/StarBackground';
import CapsuleLocked from '@/components/CapsuleLocked';
import CapsuleReveal from '@/components/CapsuleReveal';

export default function CapsuleClient({ capsule }: { capsule: CapsuleRow }) {
  const unlockAt = getUnlockDate(capsule.unlock_type as UnlockType);
  const [unlocked, setUnlocked] = useState(() => isUnlocked(capsule.unlock_type as UnlockType));

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1a0a2e 0%, #0d0520 60%, #1a0a2e 100%)' }}
    >
      <StarBackground />
      <div className="relative z-10 w-full">
        {unlocked
          ? <CapsuleReveal capsule={capsule} />
          : <CapsuleLocked capsule={capsule} unlockAt={unlockAt} onUnlocked={() => setUnlocked(true)} />
        }
      </div>
    </div>
  );
}
