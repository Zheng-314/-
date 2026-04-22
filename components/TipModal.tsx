'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function TipModal({ trigger }: { trigger: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'wechat' | 'alipay'>('wechat');

  return (
    <>
      <span onClick={() => setOpen(true)} className="cursor-pointer">{trigger}</span>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xs rounded-2xl p-6 flex flex-col items-center"
            style={{ background: '#1e0f3a', border: '1px solid rgba(245,200,66,0.2)' }}
            onClick={e => e.stopPropagation()}
          >
            <p
              className="text-lg font-bold mb-1"
              style={{ fontFamily: 'var(--font-zcool), serif', color: '#f5c842' }}
            >
              请作者喝奶茶 ☕
            </p>
            <p className="text-xs mb-5 text-center" style={{ color: 'rgba(255,212,168,0.5)' }}>
              如果这个胶囊让你感动，<br />给作者一点鼓励吧！
            </p>

            {/* Tab */}
            <div
              className="flex rounded-full p-1 mb-5 w-full"
              style={{ background: 'rgba(255,255,255,0.06)' }}
            >
              {(['wechat', 'alipay'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className="flex-1 py-2 rounded-full text-sm font-medium transition-all"
                  style={tab === t
                    ? { background: 'linear-gradient(135deg,#f97316,#f5c842)', color: '#1a0a2e' }
                    : { color: 'rgba(255,212,168,0.5)' }
                  }
                >
                  {t === 'wechat' ? '微信支付' : '支付宝'}
                </button>
              ))}
            </div>

            {/* QR placeholder — replace with real QR images */}
            <div
              className="w-44 h-44 rounded-xl flex items-center justify-center mb-4"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px dashed rgba(245,200,66,0.3)' }}
            >
              {tab === 'wechat' ? (
                <Image src="/qr-wechat.png" alt="微信收款码" width={160} height={160}
                  className="rounded-lg object-contain"
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              ) : (
                <Image src="/qr-alipay.png" alt="支付宝收款码" width={160} height={160}
                  className="rounded-lg object-contain"
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              )}
            </div>

            <p className="text-xs mb-5" style={{ color: 'rgba(255,212,168,0.4)' }}>
              扫码打赏，金额随意 💛
            </p>

            <button
              onClick={() => setOpen(false)}
              className="w-full py-3 rounded-full text-sm transition-all active:scale-95"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,212,168,0.6)' }}
            >
              关闭
            </button>
          </div>
        </div>
      )}
    </>
  );
}
