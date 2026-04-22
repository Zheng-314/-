import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getCapsule, incrementViewCount } from '@/lib/supabase-server';
import { isUnlocked, type UnlockType } from '@/lib/unlock-dates';
import CapsuleClient from './CapsuleClient';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const capsule = await getCapsule(id);
  if (!capsule) return { title: '时光胶囊' };

  const unlocked = isUnlocked(capsule.unlock_type as UnlockType);
  const title = unlocked
    ? `${capsule.author_name} 的时光胶囊已开启 🎉`
    : `${capsule.author_name} 封存了一个高考时光胶囊 🔒`;
  const description = unlocked
    ? capsule.content.slice(0, 80) + (capsule.content.length > 80 ? '…' : '')
    : '高考结束后，这个胶囊将为 TA 打开。你也来写一封给未来自己的信吧。';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: '/og-default.png', width: 1200, height: 630 }],
    },
  };
}

export default async function CapsulePage({ params }: Props) {
  const { id } = await params;
  const capsule = await getCapsule(id);
  if (!capsule) notFound();

  await incrementViewCount(id);

  return <CapsuleClient capsule={capsule} />;
}
