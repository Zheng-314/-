'use client';
import { useState, useId } from 'react';
import { useRouter } from 'next/navigation';
import ImageUploader from './ImageUploader';
import { UNLOCK_LABELS, type UnlockType } from '@/lib/unlock-dates';

const UNLOCK_TYPES: UnlockType[] = ['exam_end', 'scores_released'];

export default function CreateForm() {
  const router = useRouter();
  const tempId = useId().replace(/:/g, '');
  const [authorName, setAuthorName] = useState('');
  const [content, setContent] = useState('');
  const [unlockType, setUnlockType] = useState<UnlockType>('exam_end');
  const [imageUrl, setImageUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim()) { setError('请填写你的名字'); return; }
    if (content.trim().length < 10) { setError('内容至少 10 个字'); return; }
    setError('');
    setSubmitting(true);

    const res = await fetch('/api/capsules', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        author_name: authorName.trim(),
        content: content.trim(),
        unlock_type: unlockType,
        image_url: imageUrl || null,
      }),
    });

    if (!res.ok) {
      setError('创建失败，请重试');
      setSubmitting(false);
      return;
    }

    const { id } = await res.json();
    router.push(`/capsule/${id}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full max-w-md mx-auto px-4 py-8">
      {/* 名字 */}
      <div>
        <label className="block text-sm mb-2" style={{ color: '#c2570a' }}>你的名字</label>
        <input
          type="text"
          value={authorName}
          onChange={e => setAuthorName(e.target.value)}
          placeholder="写下你的名字或昵称"
          maxLength={20}
          className="w-full px-4 py-3 rounded-xl text-base outline-none transition-all"
          style={{
            background: 'rgba(249,115,22,0.06)',
            border: '1px solid rgba(249,115,22,0.25)',
            color: '#3d2b1f',
            fontFamily: 'var(--font-noto), sans-serif',
          }}
        />
      </div>

      {/* 内容 */}
      <div>
        <label className="block text-sm mb-2" style={{ color: '#c2570a' }}>
          写给高考后的自己
          <span className="ml-2 text-xs" style={{ color: 'rgba(194,87,10,0.5)' }}>
            {content.length}/1000
          </span>
        </label>
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="亲爱的自己，高考结束后，当你打开这封信……"
          maxLength={1000}
          rows={7}
          className="w-full px-4 py-3 rounded-xl text-base outline-none resize-none transition-all leading-8"
          style={{
            background: 'rgba(249,115,22,0.06)',
            border: '1px solid rgba(249,115,22,0.25)',
            color: '#3d2b1f',
            fontFamily: 'var(--font-noto), sans-serif',
          }}
        />
      </div>

      {/* 图片 */}
      <ImageUploader capsuleId={tempId} onUploaded={setImageUrl} />

      {/* 解锁时间 */}
      <div>
        <label className="block text-sm mb-2" style={{ color: '#c2570a' }}>什么时候打开？</label>
        <div className="flex flex-col gap-2">
          {UNLOCK_TYPES.map(type => (
            <label
              key={type}
              className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all"
              style={{
                background: unlockType === type ? 'rgba(249,115,22,0.12)' : 'rgba(249,115,22,0.04)',
                border: `1px solid ${unlockType === type ? 'rgba(249,115,22,0.5)' : 'rgba(249,115,22,0.15)'}`,
              }}
            >
              <input
                type="radio"
                name="unlockType"
                value={type}
                checked={unlockType === type}
                onChange={() => setUnlockType(type)}
                className="accent-orange-500"
              />
              <span className="text-sm" style={{ color: '#3d2b1f' }}>{UNLOCK_LABELS[type]}</span>
            </label>
          ))}
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-4 rounded-full text-base font-semibold transition-all active:scale-95 disabled:opacity-60"
        style={{
          background: 'linear-gradient(135deg, #f97316, #f5c842)',
          color: '#1a0a2e',
          boxShadow: '0 4px 20px rgba(249,115,22,0.35)',
        }}
      >
        {submitting ? '封存中…' : '封存时光胶囊 🔒'}
      </button>

      <p className="text-xs text-center" style={{ color: 'rgba(194,87,10,0.4)' }}>
        封存后将生成专属链接，可分享给朋友
      </p>
    </form>
  );
}
