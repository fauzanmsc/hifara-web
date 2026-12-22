module.exports=["[project]/lib/whatsapp.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_ADMIN_WA",
    ()=>DEFAULT_ADMIN_WA,
    "DEFAULT_TIMEZONE_LABEL",
    ()=>DEFAULT_TIMEZONE_LABEL,
    "buildPriceInquiryMessage",
    ()=>buildPriceInquiryMessage,
    "buildPriceInquiryUrl",
    ()=>buildPriceInquiryUrl,
    "buildTripConsultMessage",
    ()=>buildTripConsultMessage,
    "buildTripConsultUrl",
    ()=>buildTripConsultUrl,
    "buildUnitBookingMessage",
    ()=>buildUnitBookingMessage,
    "buildUnitBookingUrl",
    ()=>buildUnitBookingUrl,
    "buildWaUrl",
    ()=>buildWaUrl,
    "formatDateIndo",
    ()=>formatDateIndo,
    "getTodayJakartaYmd",
    ()=>getTodayJakartaYmd,
    "isValidIndonesianWa",
    ()=>isValidIndonesianWa,
    "isValidOptionalEmail",
    ()=>isValidOptionalEmail,
    "normalizeIndonesianWa",
    ()=>normalizeIndonesianWa,
    "resolveAdminWa",
    ()=>resolveAdminWa
]);
const DEFAULT_ADMIN_WA = '6281242099798';
const DEFAULT_TIMEZONE_LABEL = 'WIB';
function resolveAdminWa(settingsPhone) {
    const candidates = [
        settingsPhone,
        process.env.NEXT_PUBLIC_ADMIN_WHATSAPP,
        DEFAULT_ADMIN_WA
    ];
    for (const c of candidates){
        const digits = String(c || '').replace(/\D/g, '');
        if (!digits) continue;
        if (digits.startsWith('0') && digits.length >= 9) return '62' + digits.slice(1);
        if (digits.startsWith('62') && digits.length >= 10) return digits;
    }
    return DEFAULT_ADMIN_WA;
}
function normalizeIndonesianWa(raw) {
    const cleaned = raw.trim().replace(/[\s\-().]/g, '');
    if (!cleaned) return '';
    if (cleaned.startsWith('+62')) return '62' + cleaned.slice(3).replace(/\D/g, '');
    if (cleaned.startsWith('62')) return cleaned.replace(/\D/g, '');
    if (cleaned.startsWith('0')) return '62' + cleaned.slice(1).replace(/\D/g, '');
    return cleaned.replace(/\D/g, '');
}
function isValidIndonesianWa(raw) {
    const cleaned = raw.trim().replace(/[\s\-().]/g, '');
    if (!/^(\+62|62|0)8\d{7,12}$/.test(cleaned)) return false;
    return true;
}
function isValidOptionalEmail(raw) {
    const v = raw.trim();
    if (!v) return true;
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}
const MONTHS_ID = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember'
];
function formatDateIndo(ymd) {
    const m = String(ymd || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return ymd || '—';
    const y = Number(m[1]);
    const mo = Number(m[2]) - 1;
    const d = Number(m[3]);
    return `${d} ${MONTHS_ID[mo] || m[2]} ${y}`;
}
function getTodayJakartaYmd() {
    return new Date().toLocaleDateString('en-CA', {
        timeZone: 'Asia/Jakarta'
    });
}
function buildWaUrl(phone, message) {
    const clean = resolveAdminWa(phone);
    return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}
function buildPriceInquiryMessage(unitName) {
    return [
        'Halo Admin HIFARA!',
        '',
        'Saya tertarik untuk menyewa kendaraan berikut.',
        '',
        `Unit : ${unitName}`,
        '',
        'Mohon informasi mengenai harga sewa, fasilitas, dan ketentuan penyewaan unit tersebut.',
        '',
        'Terima kasih.'
    ].join('\n');
}
function buildPriceInquiryUrl(phone, unitName) {
    return buildWaUrl(phone, buildPriceInquiryMessage(unitName));
}
function buildTripConsultMessage(params) {
    return [
        'Halo Admin HIFARA!',
        '',
        'Saya ingin berkonsultasi mengenai kebutuhan transportasi untuk perjalanan saya.',
        '',
        '*DETAIL PERJALANAN*',
        '',
        '📍 Lokasi Penjemputan',
        params.pickup.trim(),
        '',
        '🏁 Tujuan Perjalanan',
        params.destination.trim(),
        '',
        '📅 Tanggal Mulai',
        formatDateIndo(params.startDate),
        '',
        '📅 Tanggal Selesai',
        formatDateIndo(params.endDate),
        '',
        'Mohon informasi mengenai rekomendasi unit, ketersediaan kendaraan, dan penawaran harga untuk perjalanan tersebut.',
        '',
        'Terima kasih.'
    ].join('\n');
}
function buildTripConsultUrl(phone, params) {
    return buildWaUrl(phone, buildTripConsultMessage(params));
}
function buildUnitBookingMessage(p) {
    const tz = p.timezone || DEFAULT_TIMEZONE_LABEL;
    const email = (p.customerEmail || '').trim();
    const notes = (p.notes || '').trim();
    const lines = [
        'Halo Admin HIFARA! 👋',
        '',
        'Saya ingin melakukan pengecekan ketersediaan kendaraan dengan detail berikut.',
        '',
        '*DATA CUSTOMER*',
        `Nama : ${p.customerName.trim()}`,
        `WhatsApp : ${p.customerPhone.trim()}`
    ];
    if (email) {
        lines.push(`Email : ${email}`);
    }
    lines.push('', '*UNIT KENDARAAN*', `Unit : ${p.unitName.trim()}`, 'Durasi Standar : 12 jam/hari', '', '*JADWAL PENYEWAAN*', `Tanggal Mulai : ${formatDateIndo(p.startDate)}`, `Jam Mulai : ${p.startTime} ${tz}`, '', `Tanggal Selesai : ${formatDateIndo(p.endDate)}`, `Jam Selesai : ${p.endTime} ${tz}`, '', '*DETAIL PERJALANAN*', `📍 Dari : ${p.pickup.trim()}`, `🏁 Ke : ${p.destination.trim()}`, '', '*LAYANAN TAMBAHAN*');
    if (p.additionalServices.length > 0) {
        p.additionalServices.forEach((srv)=>{
            lines.push(`✓ ${srv}`);
        });
    } else {
        lines.push('Tidak ada');
    }
    if (notes) {
        lines.push('', '*CATATAN TAMBAHAN*', notes);
    }
    lines.push('', 'Mohon informasi mengenai ketersediaan unit dan penawaran harga terbaik untuk kebutuhan perjalanan tersebut.', '', 'Terima kasih.');
    return lines.join('\n');
}
function buildUnitBookingUrl(phone, payload) {
    return buildWaUrl(phone, buildUnitBookingMessage(payload));
}
})];

//# sourceMappingURL=lib_whatsapp_ts_081tc7da0_4e2._.js.map