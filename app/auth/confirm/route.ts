import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../lib/db';
import type { EmailOtpType } from '@supabase/supabase-js';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const s = await db();
  const code = url.searchParams.get('code');
  const token_hash = url.searchParams.get('token_hash');
  const type = url.searchParams.get('type');
  const next = url.searchParams.get('next') || '/akun';
  let target =
    /^\/(?!\/)[a-zA-Z0-9/_-]*(?:\?[^#\\]*)?$/.test(next) && !next.includes('\\')
      ? next
      : '/akun';

  let ok = false;
  if (code) {
    const { error } = await s.auth.exchangeCodeForSession(code);
    ok = !error;
  } else if (
    token_hash &&
    type &&
    ['email', 'signup', 'recovery', 'invite', 'magiclink', 'email_change'].includes(type)
  ) {
    const { error } = await s.auth.verifyOtp({
      token_hash,
      type: type as EmailOtpType,
    });
    ok = !error;
  }

  if (ok) {
    const {
      data: { user },
    } = await s.auth.getUser();
    if (user) {
      const { data: prof } = await s
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .maybeSingle();
      if (prof?.role === 'admin') {
        if (target.startsWith('/akun')) target = '/admin';
      } else if (target.startsWith('/admin')) {
        target = '/akun?pesan=' + encodeURIComponent('Akses admin ditolak. Anda masuk sebagai pelanggan.');
      }
    }
  }

  const fallbackPath = target.startsWith('/admin') ? '/admin/masuk' : '/masuk';
  const failMsg = url.searchParams.get('error')
    ? 'Login dibatalkan atau gagal. Silakan coba lagi.'
    : 'Tautan tidak valid atau kedaluwarsa.';

  return NextResponse.redirect(
    new URL(ok ? target : `${fallbackPath}?pesan=${encodeURIComponent(failMsg)}`, url.origin)
  );
}
