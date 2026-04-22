'use client';
import { useState } from 'react';
import Image from 'next/image';
import type { CapsuleRow } from '@/lib/supabase';
import TipModal from './TipModal';

export default function CapsuleReveal({ capsule }: { capsule: CapsuleRow }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const createdDate = new Date(capsule.created_at).toLocaleDateString('zh-CN', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="animate-reveal flex flex-col items-center px-4 py-10 max-w-lg mx-auto w-full">
      {/* 开启动画头部 */}
      <div className="text-5xl mb-4 animate-float">🎉</div>
      <p className="text-sm mb-1" style={{ color: 'rgba(255,179,198,0.7)' }}>时光胶囊已开启</p>
      <h2
        className="text-2xl font-bold mb-1"
        style={{ fontFamily: 'var(--font-zcool), serif', color: '#f5c842' }}
      >
        {capsule.author_name}
      </h2>
      <p className="text-xs mb-8" style={{ color: 'rgba(255,212,168,0.4)' }}>
        封存于 {createdDate}
      </p>

      {/* 信纸内容 */}
      <div
        className="w-full rounded-2xl p-6 sm:p-8 mb-6"
        style={{
          background: '#fdf6e3',
          boxShadow: '0 8px 40px rgba(0,0,0,0.3)',
        }}
      >
        {/* 信纸横线装饰 */}
        <div className="mb-4 pb-3" style={{ borderBottom: '1px solid rgba(249,115,22,0.2)' }}>
          <span className="text-xs" style={{ color: '#c2570a', fontFamily: 'var(--font-zcool), serif' }}>
            亲爱的自己，
          </span>
        </div>
        <p
          className="text-base leading-8 whitespace-pre-wrap"
          style={{ color: '#3d2b1f', fontFamily: 'var(--font-noto), sans-serif' }}
        >
          {capsule.content}
        </p>
        {capsule.image_url && (
          <div className="mt-6 rounded-xl overflow-hidden">
            <Image
              src={capsule.image_url}
              alt="胶囊图片"
              width={600}
              height={400}
              className="w-full h-auto object-cover"
            />
          </div>
        )}
        <div className="mt-6 pt-3 text-right" style={{ borderTop: '1px solid rgba(249,115,22,0.2)' }}>
          <span className="text-xs" style={{ color: '#c2570a', fontFamily: 'var(--font-zcool), serif' }}>
            — {capsule.author_name}
          </span>
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="flex gap-3 w-full max-w-xs">
        <button
          onClick={handleShare}
          className="flex-1 py-3 rounded-full text-sm font-medium transition-all active:scale-95"
          style={{
            background: 'rgba(245,200,66,0.15)',
            border: '1px solid rgba(245,200,66,0.4)',
            color: '#f5c842',
          }}
        >
          {copied ? '✓ 已复制链接' : '分享给朋友'}
        </button>
        <TipModal trigger={
          <button
            className="flex-1 py-3 rounded-full text-sm font-medium transition-all active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #f97316, #f5c842)',
              color: '#1a0a2e',
            }}
          >
            请作者喝奶茶 ☕
          </button>
        } />
      </div>

      <p className="mt-6 text-xs text-center" style={{ color: 'rgba(255,212,168,0.35)' }}>
        你也来写一封给未来自己的信吧
      </p>
      <a
        href="/create"
        className="mt-2 text-xs underline underline-offset-2 transition-colors"
        style={{ color: 'rgba(245,200,66,0.5)' }}
      >
        创建我的时光胶囊 →
      </a>
    </div>
  );
}
