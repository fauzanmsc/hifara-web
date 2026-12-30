import { configured, db } from './db';
import {
  normalizeTicketCategory,
  normalizeTicketPriority,
  normalizeTicketStatus,
  type SupportTicketMessage,
  type SupportTicketRecord,
} from './support-tickets';

const TICKET_SLUG_PREFIX = 'support-ticket-';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

function mapTicketRow(r: Row): SupportTicketRecord {
  const msgs = Array.isArray(r.messages) ? (r.messages as SupportTicketMessage[]) : [];
  return {
    id: String(r.id),
    code: String(r.code || ''),
    userId: String(r.user_id || ''),
    senderRole: r.sender_role === 'partner' ? 'partner' : 'customer',
    senderName: String(r.sender_name || ''),
    senderCompany: String(r.sender_company || ''),
    senderPhone: String(r.sender_phone || ''),
    senderEmail: String(r.sender_email || ''),
    subject: String(r.subject || ''),
    category: normalizeTicketCategory(r.category),
    priority: normalizeTicketPriority(r.priority),
    bookingCode: String(r.booking_code || ''),
    status: normalizeTicketStatus(r.status),
    messages: msgs,
    lastMessageAt: String(r.last_message_at || r.updated_at || r.created_at || ''),
    lastSenderRole:
      r.last_sender_role === 'admin'
        ? 'admin'
        : r.last_sender_role === 'partner'
        ? 'partner'
        : 'user',
    createdAt: String(r.created_at || ''),
    updatedAt: String(r.updated_at || r.created_at || ''),
  };
}

export async function listSupportTickets(filter?: {
  userId?: string;
}): Promise<SupportTicketRecord[]> {
  if (!configured()) return [];
  const s = await db();
  let query = s
    .from('support_tickets')
    .select('*')
    .order('last_message_at', { ascending: false })
    .limit(300);
  if (filter?.userId) query = query.eq('user_id', filter.userId);

  const [{ data: tableRows, error }, { data: fbRows }] = await Promise.all([
    query,
    s
      .from('content')
      .select('slug, body, created_at')
      .like('slug', `${TICKET_SLUG_PREFIX}%`)
      .order('created_at', { ascending: false })
      .limit(300),
  ]);

  const map = new Map<string, SupportTicketRecord>();
  if (!error && Array.isArray(tableRows)) {
    for (const r of tableRows as Row[]) {
      const rec = mapTicketRow(r);
      map.set(rec.id, rec);
    }
  }
  for (const r of (fbRows as Row[]) || []) {
    try {
      const parsed = JSON.parse(String(r.body || '')) as SupportTicketRecord;
      if (!parsed?.id || map.has(parsed.id)) continue;
      if (filter?.userId && parsed.userId !== filter.userId) continue;
      map.set(parsed.id, {
        ...parsed,
        status: normalizeTicketStatus(parsed.status),
        priority: normalizeTicketPriority(parsed.priority),
        category: normalizeTicketCategory(parsed.category),
        messages: Array.isArray(parsed.messages) ? parsed.messages : [],
      });
    } catch {
      // ignore invalid JSON
    }
  }

  return Array.from(map.values()).sort((a, z) =>
    String(z.lastMessageAt || z.updatedAt || z.createdAt).localeCompare(
      String(a.lastMessageAt || a.updatedAt || a.createdAt)
    )
  );
}

export async function getSupportTicketById(id: string): Promise<SupportTicketRecord | null> {
  if (!configured() || !id) return null;
  const s = await db();
  const { data: row, error } = await s
    .from('support_tickets')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (!error && row) return mapTicketRow(row as Row);

  const { data: fb } = await s
    .from('content')
    .select('body')
    .eq('slug', `${TICKET_SLUG_PREFIX}${id}`)
    .maybeSingle();
  if (fb?.body) {
    try {
      const parsed = JSON.parse(String(fb.body)) as SupportTicketRecord;
      return {
        ...parsed,
        status: normalizeTicketStatus(parsed.status),
        priority: normalizeTicketPriority(parsed.priority),
        category: normalizeTicketCategory(parsed.category),
        messages: Array.isArray(parsed.messages) ? parsed.messages : [],
      };
    } catch {
      return null;
    }
  }
  return null;
}

export async function saveSupportTicket(
  record: SupportTicketRecord
): Promise<{ ok: boolean; error?: string }> {
  if (!configured()) return { ok: false, error: 'Database belum dikonfigurasi.' };
  const s = await db();
  const nowIso = new Date().toISOString();
  const payload: SupportTicketRecord = {
    ...record,
    status: normalizeTicketStatus(record.status),
    priority: normalizeTicketPriority(record.priority),
    category: normalizeTicketCategory(record.category),
    messages: Array.isArray(record.messages) ? record.messages : [],
    lastMessageAt: record.lastMessageAt || nowIso,
    createdAt: record.createdAt || nowIso,
    updatedAt: nowIso,
  };

  const { error: tableErr } = await s.from('support_tickets').upsert(
    {
      id: payload.id,
      code: payload.code,
      user_id: payload.userId,
      sender_role: payload.senderRole,
      sender_name: payload.senderName,
      sender_company: payload.senderCompany,
      sender_phone: payload.senderPhone,
      sender_email: payload.senderEmail,
      subject: payload.subject,
      category: payload.category,
      priority: payload.priority,
      booking_code: payload.bookingCode,
      status: payload.status,
      messages: payload.messages,
      last_message_at: payload.lastMessageAt,
      last_sender_role: payload.lastSenderRole,
      created_at: payload.createdAt,
      updated_at: payload.updatedAt,
    },
    { onConflict: 'id' }
  );

  if (!tableErr) return { ok: true };

  // Fallback ke tabel content agar langsung aktif tanpa menunggu migrasi SQL
  const { error: fbErr } = await s.from('content').upsert(
    {
      slug: `${TICKET_SLUG_PREFIX}${payload.id}`,
      title: `Ticket ${payload.code}: ${payload.subject}`,
      body: JSON.stringify(payload),
      published: false,
    },
    { onConflict: 'slug' }
  );
  if (fbErr) return { ok: false, error: fbErr.message || tableErr.message };
  return { ok: true };
}
