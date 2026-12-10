import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';
const sql=readFileSync('supabase/migrations/001_initial.sql','utf8');
test('Migrasi mengandung constraint bentrok armada dan kru',()=>{assert.match(sql,/exclude using gist\(fleet_id with =,period with &&\)/);assert.match(sql,/exclude using gist\(crew_id with =,period with &&\)/)});
test('Migrasi tidak memberi akses tulis booking langsung kepada pelanggan',()=>{assert.match(sql,/revoke all on all tables/);assert.match(sql,/booking_read.*customer_id=auth.uid\(\)/);assert.doesNotMatch(sql,/grant insert,update,delete on bookings/)});
test('Bukti transfer bersifat privat',()=>{assert.match(sql,/'proofs','proofs',false/);assert.match(sql,/proof_read.*auth.uid\(\)/)});
test('Konfigurasi deployment tersedia',()=>{for(const f of ['.env.example','next.config.ts','proxy.ts','docs/PRD.md','.github/workflows/ci.yml'])assert.ok(existsSync(f),f)});
