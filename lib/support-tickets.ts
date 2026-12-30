export type SupportTicketStatus = 'open' | 'in_progress' | 'resolved';
export type SupportTicketPriority = 'normal' | 'high';
export type SupportTicketCategory =
  | 'Booking & Unit'
  | 'Pembayaran & Tagihan'
  | 'Kendala Operasional'
  | 'Kemitraan R2R'
  | 'Lainnya';

export type SupportTicketMessage = {
  id: string;
  senderRole: 'user' | 'partner' | 'admin';
  senderName: string;
  senderAvatar?: string;
  body: string;
  attachmentUrl?: string;
  attachmentName?: string;
  createdAt: string;
};

export type SupportTicketRecord = {
  id: string;
  code: string;
  userId: string;
  senderRole: 'partner' | 'customer';
  senderName: string;
  senderCompany: string;
  senderPhone: string;
  senderEmail: string;
  subject: string;
  category: SupportTicketCategory;
  priority: SupportTicketPriority;
  bookingCode: string;
  status: SupportTicketStatus;
  messages: SupportTicketMessage[];
  lastMessageAt: string;
  lastSenderRole: 'user' | 'partner' | 'admin';
  createdAt: string;
  updatedAt: string;
};

export function normalizeTicketStatus(raw?: string | null): SupportTicketStatus {
  const s = String(raw || '').trim().toLowerCase();
  if (s === 'in_progress' || s === 'resolved') return s;
  return 'open';
}

export function normalizeTicketPriority(raw?: string | null): SupportTicketPriority {
  return String(raw || '').trim().toLowerCase() === 'high' ? 'high' : 'normal';
}

export function normalizeTicketCategory(raw?: string | null): SupportTicketCategory {
  const s = String(raw || '').trim();
  if (
    s === 'Booking & Unit' ||
    s === 'Pembayaran & Tagihan' ||
    s === 'Kendala Operasional' ||
    s === 'Kemitraan R2R' ||
    s === 'Lainnya'
  ) {
    return s;
  }
  return 'Booking & Unit';
}

export function ticketStatusLabel(status: SupportTicketStatus): string {
  switch (status) {
    case 'in_progress':
      return 'Diproses Admin';
    case 'resolved':
      return 'Selesai';
    default:
      return 'Terbuka';
  }
}
