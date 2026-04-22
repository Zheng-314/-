import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase-server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { author_name, content, unlock_type, image_url } = body;

  if (!author_name || !content || !unlock_type) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }
  if (!['exam_end', 'scores_released'].includes(unlock_type)) {
    return NextResponse.json({ error: 'Invalid unlock_type' }, { status: 400 });
  }
  if (content.length > 1000 || author_name.length > 20) {
    return NextResponse.json({ error: 'Content too long' }, { status: 400 });
  }

  const client = createServerClient();
  const { data, error } = await client
    .from('capsules')
    .insert({ author_name, content, unlock_type, image_url: image_url || null })
    .select('id')
    .single();

  if (error) {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }

  return NextResponse.json({ id: data.id }, { status: 201 });
}
