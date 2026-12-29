import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
export const configured = () => !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
export async function db(){const jar=await cookies();return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,{cookies:{getAll:()=>jar.getAll(),setAll(items){try{items.forEach(({name,value,options})=>jar.set(name,value,options))}catch{/* proxy refreshes server component cookies */}}}})}
export const identity = cache(async () => {if(!configured())return null;const s=await db();const {data:{user}}=await s.auth.getUser();if(!user)return null;const {data:profile}=await s.from('profiles').select('*').eq('id',user.id).maybeSingle();return {user,profile};});
export async function requireUser(next='/akun'){const a=await identity();if(!a)redirect('/masuk?next='+encodeURIComponent(next));return a;}
export async function requireAdmin(){const a=await requireUser('/admin');if(a.profile?.role!=='admin')redirect('/akun?pesan=Akses+admin+ditolak');return a;}
export async function redirectIfAuthenticated(next?: string) {
  const a = await identity();
  if (!a) return;
  const isAdmin = a.profile?.role === 'admin';
  const candidate = (next || '').trim();
  const isSafeInternal =
    /^\/(?!\/)[a-zA-Z0-9/_-]*(?:\?[^#\\]*)?$/.test(candidate) &&
    !candidate.includes('\\') &&
    !candidate.startsWith('/masuk') &&
    !candidate.startsWith('/admin/masuk') &&
    !candidate.startsWith('/daftar');
  if (isSafeInternal && (isAdmin || !candidate.startsWith('/admin'))) {
    redirect(candidate);
  }
  redirect(isAdmin ? '/admin' : '/akun');
}
export const rows = cache(async (table:string, order='created_at', limit=200) => {if(!configured())return [];const s=await db();const {data,error}=await s.from(table).select('*').order(order,{ascending:false}).limit(limit);if(error)throw new Error('Gagal membaca data: '+table);return data||[];});
export const rowsWhere = cache(async (table:string, column:string, value:string|boolean|number, order='created_at', limit=200) => {if(!configured())return [];const s=await db();const {data,error}=await s.from(table).select('*').eq(column,value).order(order,{ascending:false}).limit(limit);if(error)throw new Error('Gagal membaca data: '+table);return data||[];});
export const publicRows = cache(async (table:string, columns:string, order='created_at') => {if(!configured())return [];const s=await db();const {data,error}=await s.from(table).select(columns).order(order,{ascending:false}).limit(200);if(error)return [];return data||[];});
export const rupiah=(n:unknown)=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(n)||0);
export const waktu=(n:unknown)=>n?new Intl.DateTimeFormat('id-ID',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Jakarta'}).format(new Date(String(n)))+' WIB':'-';
export const label=(s:unknown)=>String(s??'-').replaceAll('_',' ');
export const site = () => {
  const raw = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '') ||
    (process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : '') ||
    'http://localhost:3000'
  )
    .trim()
    .replace(/\/$/, '');
  return /^https?:\/\//i.test(raw) ? raw : 'https://' + raw;
};
