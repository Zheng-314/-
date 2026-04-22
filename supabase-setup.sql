-- 在 Supabase SQL Editor 中执行此文件

create table if not exists capsules (
  id            uuid primary key default gen_random_uuid(),
  author_name   text not null,
  content       text not null,
  image_url     text,
  unlock_type   text not null check (unlock_type in ('exam_end', 'scores_released')),
  created_at    timestamptz not null default now(),
  view_count    integer not null default 0
);

alter table capsules enable row level security;

create policy "Public read" on capsules for select using (true);
create policy "Public insert" on capsules for insert with check (true);

create or replace function increment_view_count(capsule_id uuid)
returns void language sql security definer as $$
  update capsules set view_count = view_count + 1 where id = capsule_id;
$$;

-- Storage: 在 Supabase Dashboard > Storage 中手动创建 bucket:
-- Name: capsule-images
-- Public: true
-- File size limit: 5242880 (5MB)
-- Allowed MIME types: image/jpeg, image/png, image/webp, image/gif
