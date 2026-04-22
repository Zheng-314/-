'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { getSupabaseClient } from '@/lib/supabase';

export default function ImageUploader({
  capsuleId,
  onUploaded,
}: {
  capsuleId: string;
  onUploaded: (url: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      setError('图片不能超过 5MB');
      return;
    }
    setError('');
    setPreview(URL.createObjectURL(file));
    setUploading(true);

    const ext = file.name.split('.').pop();
    const path = `${capsuleId}/photo.${ext}`;
    const { error: uploadError } = await getSupabaseClient().storage
      .from('capsule-images')
      .upload(path, file, { upsert: true });

    if (uploadError) {
      setError('上传失败，请重试');
      setUploading(false);
      return;
    }

    const { data } = getSupabaseClient().storage.from('capsule-images').getPublicUrl(path);
    onUploaded(data.publicUrl);
    setUploading(false);
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
      {preview ? (
        <div className="relative rounded-xl overflow-hidden">
          <Image src={preview} alt="预览" width={400} height={300} className="w-full h-48 object-cover" />
          <button
            type="button"
            onClick={() => { setPreview(null); onUploaded(''); }}
            className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center text-sm"
            style={{ background: 'rgba(0,0,0,0.6)', color: '#fff' }}
          >
            ✕
          </button>
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center"
              style={{ background: 'rgba(0,0,0,0.4)' }}>
              <span className="text-white text-sm">上传中…</span>
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full h-28 rounded-xl flex flex-col items-center justify-center gap-2 transition-all active:scale-98"
          style={{
            border: '2px dashed rgba(249,115,22,0.3)',
            background: 'rgba(249,115,22,0.05)',
            color: 'rgba(249,115,22,0.6)',
          }}
        >
          <span className="text-2xl">📷</span>
          <span className="text-sm">添加一张照片（可选）</span>
        </button>
      )}
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
