import {requireUser} from '../../../lib/db';import {redirect} from 'next/navigation';import Mfa from './mfa';
export const dynamic='force-dynamic';
export default async function AdminMfa(){const a=await requireUser('/admin/mfa');if(a.profile?.role!=='admin')redirect('/akun');return <main className="wrap"><div className="card auth"><div className="eyebrow">HIFARA / Keamanan admin</div><h1>Verifikasi dua langkah</h1><p>Gunakan aplikasi autentikator TOTP. Ini wajib untuk mengakses panel pengelola.</p><Mfa/></div></main>}
