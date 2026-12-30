import Link from "next/link";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import SiteHeader from "../components/SiteHeader";
import AlertModal from "../components/AlertModal";
import HeroSlider from "../components/HeroSlider";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import FooterBackdropSlider from "../components/FooterBackdropSlider";
import LocationMap from "../components/LocationMap";
import PartnerMarquee from "../components/PartnerMarquee";
import TestimonialCarousel from "../components/TestimonialCarousel";
import TripPlannerDock from "../components/TripPlannerDock";
import UnitBookingClient, { type PublicAddonOption } from "../components/UnitBookingClient";
import FleetCatalog from "../components/FleetCatalog";
import ExclusivePackageCard from "../components/ExclusivePackageCard";
import WhatsAppIcon from "../components/WhatsAppIcon";
import FaqAccordion from "../components/FaqAccordion";
import GalleryGrid from "../components/GalleryGrid";
import VehicleGallery from "../components/VehicleGallery";
import CopyTextButton from "../components/CopyTextButton";
import R2RApplicationForm from "../components/R2RApplicationForm";
import { configured, db, identity, rupiah, waktu } from "../../lib/db";
import { r2rPartnerStatusLabel } from "../../lib/r2r";
import { getR2RPartnerByUserId } from "../../lib/r2r-store";
import { buildPriceInquiryUrl, resolveAdminWa } from "../../lib/whatsapp";
import { buildFaqJsonLd, buildLocalBusinessJsonLd } from "../../lib/structured-data";
import { showcaseAddons, showcaseGallery } from "../../lib/showcase";
import {
  extractPromosFromContent,
  formatPromoValidDate,
} from "../../lib/promos";
import { LEGAL_DOCS, type LegalSlug } from "../../lib/legal-docs";
import { ensureInitialPromosSeeded, syncOfficialMercedesVisual } from "../../lib/ops-store";
import { customerAction, r2rPartnerAction } from "../actions";
import {
  BookingForm,
  Brand,
  Btn,
  Hidden,
  Input,
  OFFICIAL_ADDRESS,
  OFFICIAL_MAP_LAT,
  OFFICIAL_MAP_LNG,
  PageHero,
  QuickBookingDock,
  SocialLinks,
  Status,
  buildAddons,
  buildCatalogVehicles,
  buildFaqs,
  buildPackages,
  buildPartners,
  buildTestimonials,
  list,
  one,
  publicAddonsList,
  publicPackagesList,
  settings,
  type Row,
  type Search,
  val,
} from "./shared";

function formatWaDisplay(wa: string): string {
  const digits = String(wa || '').replace(/\D/g, '');
  const local = digits.startsWith('62') ? digits.slice(2) : digits.replace(/^0+/, '');
  if (local.length >= 9) {
    return `(+62) ${local.slice(0, 3)}-${local.slice(3, 7)}-${local.slice(7)}`;
  }
  return local ? `(+62) ${local}` : '(+62) 812-4209-9798';
}

export async function PublicLayout({
  children,
  notice,
}: {
  children: React.ReactNode;
  notice: string;
}) {
  const [a, s] = await Promise.all([identity(), settings()]);
  const footerWa = resolveAdminWa(s?.phone);
  return (
    <>
      <a className="skip" href="#konten">
        Lewati ke konten
      </a>
      <SiteHeader
        loggedIn={!!a}
        isAdmin={a?.profile?.role === 'admin'}
        userName={a?.profile?.name || ''}
      />
      <AlertModal message={notice} />
      <main id="konten">
        {!configured() && (
          <div className="wrap">
            <div className="alert">
              Mode pratinjau aktif. Hubungkan database Supabase untuk mengaktifkan akun &amp; reservasi langsung.
            </div>
          </div>
        )}
        {children}
      </main>
      <footer className="footer">
        <FooterBackdropSlider />
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <Brand theme="light" />
              <p className="footer-desc">
                <strong>PT. Hilya Fatiyah Rachmat</strong> - Penyedia layanan transportasi &amp;
                perjalanan resmi dengan driver profesional untuk kebutuhan tour, bisnis, wedding,
                dan lainnya.
              </p>
              <div className="footer-contact-list">
                <div className="footer-contact-item is-address">
                  <span className="footer-contact-ico" aria-hidden="true">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      shapeRendering="geometricPrecision"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <span className="footer-contact-text">{s?.address || OFFICIAL_ADDRESS}</span>
                </div>
                <a
                  href={`https://wa.me/${footerWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-item footer-wa-link"
                >
                  <span className="footer-contact-ico is-wa" aria-hidden="true">
                    <WhatsAppIcon size={15} />
                  </span>
                  <span className="footer-contact-text">{formatWaDisplay(footerWa)}</span>
                </a>
                {s?.email && (
                  <a href={`mailto:${s.email}`} className="footer-contact-item footer-mail-link">
                    <span className="footer-contact-ico" aria-hidden="true">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        shapeRendering="geometricPrecision"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <span className="footer-contact-text">{s.email}</span>
                  </a>
                )}
              </div>
              <SocialLinks s={s} />
            </div>

            <div className="footer-col">
              <h3>Armada &amp; Layanan</h3>
              <Link href="/armada">Katalog Armada</Link>
              <Link href="/armada/alphard-vellfire">Alphard / Vellfire</Link>
              <Link href="/armada/hiace-premio">Hiace Premio</Link>
              <Link href="/paket-rental">Layanan Perjalanan</Link>
              <Link href="/promo">Promo &amp; Campaign</Link>
              <Link href="/layanan-tambahan">Foto, Video, dan Drone</Link>
              <Link href="/perusahaan">Layanan Perusahaan</Link>
              <Link href="/kemitraan-r2r">Kemitraan R2R</Link>
            </div>

            <div className="footer-col">
              <h3>Jelajahi &amp; Bantuan</h3>
              <Link href="/tentang-kami">Tentang HIFARA</Link>
              <Link href="/galeri">Galeri Armada &amp; Trip</Link>
              <Link href="/booking">Booking Unit</Link>
              <Link href="/faq">Tanya Jawab (FAQ)</Link>
              <Link href="/kontak">Kontak &amp; Lokasi</Link>
              <Link href="/lacak-reservasi">Lacak Reservasi</Link>
            </div>

            <div className="footer-col">
              <h3>Operasional &amp; Kebijakan</h3>
              <div className="footer-ops-box">
                <span className="footer-ops-dot" aria-hidden="true" />
                <div>
                  <strong>Layanan Reservasi 24 Jam</strong>
                  <small>Tour · Mobilitas Bisnis · Wedding · Bandara</small>
                </div>
              </div>
              <Link href="/syarat-ketentuan">Syarat &amp; Ketentuan</Link>
              <Link href="/kebijakan-privasi">Kebijakan Privasi</Link>
              <Link href="/kebijakan-pembatalan">Kebijakan Pembatalan</Link>
              <Link href="/masuk">Login Akses</Link>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} HIFARA · PT. Hilya Fatiyah Rachmat.</span>
            <span>Armada Terawat · Driver Berpengalaman · Layanan Resmi</span>
          </div>
        </div>
      </footer>
      <FloatingWhatsApp phone={s?.phone} />
    </>
  );
}


export async function Home() {
  await Promise.all([ensureInitialPromosSeeded(), syncOfficialMercedesVisual()]);
  const [dbFleet, dbPackages, dbAddons, dbContent, s] = await Promise.all([
    list('fleet'),
    publicPackagesList(),
    publicAddonsList(),
    list('content'),
    settings(),
  ]);
  const vehicles = buildCatalogVehicles(dbFleet.filter((x) => x.active));
  const pkgs = buildPackages(dbPackages.filter((x) => x.active));
  const addons = buildAddons(dbAddons.filter((x) => x.active));
  const itemsTesti = buildTestimonials(dbContent);
  const itemsFaq = buildFaqs(dbContent);
  const itemsPartner = buildPartners(dbContent);
  const promos = extractPromosFromContent(dbContent);
  const cleanWa = resolveAdminWa(s?.phone);
  const localBusinessJsonLd = buildLocalBusinessJsonLd({
    phone: cleanWa,
    email: s?.email || 'reservasi@hifara.id',
    address: s?.address || 'Medan, Sumatera Utara, Indonesia',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="hero-pill">
              <span className="hero-pill-dot" />
              PT. Hilya Fatiyah Rachmat · Car Rental &amp; Travel
            </div>
            <h1>
              Lengkapi Perjalanan Anda{' '}
              <span className="gold-text">Dengan Fasilitas &amp; Layanan Terbaik Kami</span>
            </h1>
            <div className="hero-lead-stack">
              <p className="hero-lead">
                Mobil bersih terawat dan driver ramah berpengalaman, Siap mengantar anda
                <br className="hero-lead-br" /> dengan aman dan nyaman sampai di Tujuan.
              </p>
            </div>
            <div className="actions hero-cta-group">
              <Btn href="/armada" kind="gold btn-shine hero-cta-btn is-primary">
                <svg
                  className="hero-cta-ico"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  shapeRendering="geometricPrecision"
                  aria-hidden="true"
                >
                  <path d="M19 17h2a1 1 0 0 0 1-1v-3a2 2 0 0 0-1.4-1.9L18 10l-2.4-3.6A2 2 0 0 0 14 5.5H8.5a2 2 0 0 0-1.7 1L4.6 10l-1.9.9A2 2 0 0 0 2 12.7V16a1 1 0 0 0 1 1h2" />
                  <circle cx="7.5" cy="17" r="2" />
                  <circle cx="16.5" cy="17" r="2" />
                  <path d="M9.5 17h5" />
                </svg>
                <span>Lihat Pilihan Mobil</span>
                <svg
                  className="hero-cta-arrow"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  shapeRendering="geometricPrecision"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </Btn>
              <Btn href="/reservasi" kind="outline hero-cta-btn is-secondary">
                <svg
                  className="hero-cta-ico is-gold-ico"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  shapeRendering="geometricPrecision"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="3" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                  <path d="m9 15 2 2 4-4" />
                </svg>
                <span>Rencanakan Perjalanan</span>
              </Btn>
            </div>
            <div className="hero-metrics hero-metrics-modern">
              <div className="hero-metric hero-metric-card">
                <div className="hero-metric-ico" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision">
                    <path d="M19 17h2a1 1 0 0 0 1-1v-3a2 2 0 0 0-1.4-1.9L18 10l-2.4-3.6A2 2 0 0 0 14 5.5H8.5a2 2 0 0 0-1.7 1L4.6 10l-1.9.9A2 2 0 0 0 2 12.7V16a1 1 0 0 0 1 1h2" />
                    <circle cx="7.5" cy="17" r="2" />
                    <circle cx="16.5" cy="17" r="2" />
                    <path d="M9.5 17h5" />
                  </svg>
                </div>
                <div className="hero-metric-copy">
                  <strong className="hero-metric-val">2024–2026</strong>
                  <p className="hero-metric-sub">Unit Terbaru &amp; Bersih</p>
                </div>
              </div>
              <div className="hero-metric hero-metric-card">
                <div className="hero-metric-ico" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision">
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="12 7 12 12 15.5 14" />
                    <path d="M12 3v1" />
                  </svg>
                </div>
                <div className="hero-metric-copy">
                  <strong className="hero-metric-val">12 Jam/Hari</strong>
                  <p className="hero-metric-sub">Standar Sewa + Driver</p>
                </div>
              </div>
              <div className="hero-metric hero-metric-card is-accent">
                <div className="hero-metric-ico is-live" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <i className="hero-metric-live-dot" />
                </div>
                <div className="hero-metric-copy">
                  <strong className="hero-metric-val">Siaga 24/7</strong>
                  <p className="hero-metric-sub">Respon Cepat &amp; Fleksibel</p>
                </div>
              </div>
            </div>
            <p className="hero-metrics-note">
              Melayani kebutuhan Tour, Mobilitas bisnis, wedding, dan layanan lainnya.
            </p>
          </div>

          <HeroSlider heroPromos={promos} waPhone={cleanWa} />
        </div>
      </section>

      <div className="wrap booking-dock-wrap">
        <TripPlannerDock waPhone={cleanWa} />
      </div>

      <section id="mitra" className="section partners-strip">
        <div className="wrap">
          <div className="partners-head">
            <span className="eyebrow" style={{ marginBottom: 4 }}>
              Dipercaya Banyak Perusahaan &amp; Hotel Medan
            </span>
            <p style={{ marginBottom: 0 }}>Pilihan tamu bisnis, keluarga, perhotelan, dan acara di Sumatera Utara</p>
          </div>
          <PartnerMarquee partners={itemsPartner} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">01 / Pilihan Mobil</span>
              <h2>Pilihan Mobil Siap Jalan</h2>
              <p>
                Pilih unit armada terbaik sesuai kapasitas penumpang, tanya harga lewat WhatsApp, atau langsung booking unit yang cocok.
              </p>
            </div>
            <Btn href="/armada" kind="light">
              Lihat Semua Mobil ({vehicles.length})
            </Btn>
          </div>
          <FleetCatalog vehicles={vehicles} showFilter homeLimit={3} waPhone={cleanWa} />
        </div>
      </section>

      <section className="section section-dark section-keunggulan-bg">
        <div className="section-bg-multiply" aria-hidden="true" />
        <div className="wrap">
          <div className="section-center">
            <span className="eyebrow">02 / Keunggulan Kami</span>
            <h2>Kenapa Banyak Klien Pilih HIFARA?</h2>
            <p>
              Mobil bersih, driver sopan dan tepat waktu, serta komunikasi yang mudah dari awal sampai selesai.
            </p>
          </div>

          <div className="bento-luxury">
            <div className="bento-tile bento-span-7 bento-photo-tile">
              <img src="/images/chauffeur-corporate.jpg" alt="Driver VIP HIFARA" loading="lazy" />
              <div className="bento-photo-overlay">
                <span className="eyebrow">01 · Pelayanan Ramah</span>
                <h3>Driver Ramah &amp; Hafal Rute</h3>
                <p style={{ marginBottom: 0 }}>
                  Berpakaian rapi, datang lebih awal, siap bantu barang bawaan, dan paham rute Medan hingga Danau Toba.
                </p>
              </div>
            </div>

            <div className="bento-tile bento-span-5">
              <div>
                <span className="eyebrow">02 · Kondisi Mobil</span>
                <div className="bento-big-num">2024–2026</div>
                <h3>Unit Baru &amp; Terawat</h3>
                <p>
                  Rutin servis bengkel resmi, kabin bersih wangi, dan selalu dicek sebelum menjemput Anda.
                </p>
              </div>
              <div className="tag-row">
                <span className="rule-chip">Alphard HEV</span>
                <span className="rule-chip">Hiace Premio VIP</span>
                <span className="rule-chip">Bebas Asap Rokok</span>
              </div>
            </div>

            <div className="bento-tile bento-span-4">
              <div>
                <div className="glass-icon" aria-hidden="true">03</div>
                <h3>Pesan Cepat &amp; Jelas</h3>
                <p style={{ marginBottom: 0 }}>
                  Cukup kirim jadwal lewat website atau WhatsApp, tim admin langsung bantu cek dan konfirmasi.
                </p>
              </div>
            </div>

            <div className="bento-tile bento-span-4">
              <div>
                <div className="glass-icon" aria-hidden="true">04</div>
                <h3>Kabin Lega &amp; Nyaman</h3>
                <p style={{ marginBottom: 0 }}>
                  Kursi Captain Seat empuk, AC sejuk merata, dan privasi terjaga untuk istirahat maupun kerja.
                </p>
              </div>
            </div>

            <div className="bento-tile bento-span-4">
              <div>
                <div className="glass-icon" aria-hidden="true">05</div>
                <h3>Resmi &amp; Transparan</h3>
                <p style={{ marginBottom: 0 }}>
                  Dikelola resmi oleh PT. Hilya Fatiyah Rachmat dengan ketentuan sewa 12 jam/hari yang jelas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">03 / Layanan Perjalanan</span>
              <h2>Layanan Eksklusif Sesuai Agenda Anda</h2>
              <p>
                Mulai dari Luxury Wedding Car, VIP Antar Jemput Bandara, hingga Paket Wisata Eksklusif untuk berbagai kebutuhan perjalanan Anda.
              </p>
            </div>
            <Btn href="/paket-rental" kind="light">
              Lihat Semua Layanan
            </Btn>
          </div>

          <div className="pkg-exclusive-grid is-three-col">
            {pkgs.slice(0, 3).map((p, idx) => (
              <ExclusivePackageCard key={p.slug} pkg={p} index={idx} waPhone={cleanWa} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">04 / Layanan Tambahan</span>
              <h2>Foto, Video, dan Drone dalam 1 Layanan</h2>
              <p>
                Abadikan setiap momen perjalanan, acara bisnis, maupun wedding Anda secara lengkap dalam satu paket dokumentasi profesional.
              </p>
            </div>
            <Btn href="/layanan-tambahan" kind="light">
              Detail Dokumentasi
            </Btn>
          </div>
          {addons.slice(0, 1).map((a) => (
            <article className="addon-single-showcase" key={a.id}>
              <div className="addon-single-media addon-collage-media">
                <div className="addon-collage-hero">
                  <img src={a.image} alt={a.name} loading="lazy" />
                  <span className="glass-badge badge-gold">{a.category}</span>
                </div>
                <div className="addon-collage-strip" aria-label="Peralatan dokumentasi profesional HIFARA">
                  <figure className="addon-collage-tile">
                    <img
                      src="/images/addons/gear-camera.jpg"
                      alt="Kamera Fotografi Profesional"
                      loading="lazy"
                    />
                    <figcaption className="addon-collage-tag">
                      <span>Foto Pro</span>
                    </figcaption>
                  </figure>
                  <figure className="addon-collage-tile">
                    <img
                      src="/images/addons/gear-cinema.jpg"
                      alt="Rig Video Cinematik & Gimbal"
                      loading="lazy"
                    />
                    <figcaption className="addon-collage-tag">
                      <span>Video Cinematik</span>
                    </figcaption>
                  </figure>
                  <figure className="addon-collage-tile">
                    <img
                      src="/images/addons/gear-drone-rc.jpg"
                      alt="Kontrol Aerial Drone 4K Travel Car"
                      loading="lazy"
                    />
                    <figcaption className="addon-collage-tag">
                      <span>Drone 4K</span>
                    </figcaption>
                  </figure>
                </div>
              </div>
              <div className="addon-single-body">
                <span className="addon-avail-pill">All-In Dokumentasi · Foto + Video + Drone</span>
                <h3>{a.name}</h3>
                <p>{a.description}</p>
                <ul className="check-list addon-single-list">
                  {a.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <div className="addon-single-actions">
                  <a
                    href={buildPriceInquiryUrl(cleanWa, a.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn wa-price-btn"
                  >
                    <WhatsAppIcon size={16} />
                    <span>Konsultasi &amp; Info Harga</span>
                  </a>
                  <Btn href="/booking" kind="gold btn-shine">
                    Booking Unit + Dokumentasi
                  </Btn>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-warm">
        <div className="wrap">
          <div className="section-center">
            <span className="eyebrow">05 / Cara Pesan</span>
            <h2>Pesan Mudah, Cukup 4 Langkah</h2>
            <p>Pilih mobil, isi rute dan tanggal, lalu tim admin kami langsung konfirmasi lewat WhatsApp.</p>
          </div>
          <div className="steps-flow-grid" role="list">
            {[
              {
                num: '01',
                tag: 'Langkah 01',
                title: 'Pilih Unit Armada',
                desc: 'Tentukan Toyota Alphard atau Hiace Premio sesuai jumlah penumpang dan agenda Anda.',
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 17h14l1-5-2.5-5h-11L4 12z" />
                    <circle cx="7.5" cy="17.5" r="1.5" />
                    <circle cx="16.5" cy="17.5" r="1.5" />
                    <path d="M9 10h6" />
                  </svg>
                ),
              },
              {
                num: '02',
                tag: 'Langkah 02',
                title: 'Isi Jadwal & Lokasi',
                desc: 'Masukkan alamat jemput, tujuan, tanggal berangkat, serta layanan dokumentasi bila perlu.',
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                    <path d="m9 16 2 2 4-4" />
                  </svg>
                ),
              },
              {
                num: '03',
                tag: 'Langkah 03',
                title: 'Konfirmasi via WhatsApp',
                desc: 'Tim Admin HIFARA cek ketersediaan unit secara langsung dan kirim penawaran terbaik.',
                icon: <WhatsAppIcon size={25} />,
              },
              {
                num: '04',
                tag: 'Langkah 04',
                title: 'Driver Siap Menjemput',
                desc: 'Unit bersih dan driver rapi tiba lebih awal di lokasi jemput atau bandara.',
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                ),
              },
            ].map((step, idx, arr) => (
              <div className="step-flow-item" key={step.num} role="listitem">
                <article className="step-graphic-card">
                  <div className="step-graphic-visual">
                    <span className="step-graphic-watermark" aria-hidden="true">
                      {step.num}
                    </span>
                    <div className="step-graphic-orb" aria-hidden="true">
                      {step.icon}
                    </div>
                    <span className="step-graphic-pill">{step.tag}</span>
                  </div>
                  <div className="step-graphic-body">
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                  <div className="step-graphic-bar" aria-hidden="true" />
                </article>
                {idx < arr.length - 1 && (
                  <div className="step-arrow-connector" aria-hidden="true">
                    <span className="step-arrow-node">
                      <svg className="arrow-right" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                      </svg>
                      <svg className="arrow-down" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14" />
                        <path d="m6 13 6 6 6-6" />
                      </svg>
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimoni" className="section section-dark">
        <div className="wrap">
          <div className="section-center">
            <span className="eyebrow">06 / Testimoni</span>
            <h2>Kata Mereka yang Sudah Jalan Bareng HIFARA</h2>
            <p>Cerita nyata dari keluarga, perusahaan, dan tamu yang menggunakan layanan kami di Sumut.</p>
          </div>
          <TestimonialCarousel items={itemsTesti} />
        </div>
      </section>

      <section className="section section-warm">
        <div className="wrap faq-layout">
          <div className="faq-intro">
            <span className="eyebrow">07 / Tanya Jawab</span>
            <h2>Yang Sering Ditanyakan</h2>
            <p>
              Info singkat seputar durasi sewa 12 jam, jemput Bandara Kualanamu, rute luar kota, dan dokumentasi.
            </p>
            <div className="faq-concierge-mini">
              <img src="/images/avatar-admin-cs.svg" alt="Admin HIFARA" />
              <div>
                <strong>Butuh jawaban cepat?</strong>
                <small>Admin online siap membantu.</small>
              </div>
            </div>
            <div className="actions">
              <Btn href="/faq" kind="light btn-sm">
                Semua FAQ
              </Btn>
              <a
                href={`https://wa.me/${cleanWa}`}
                target="_blank"
                rel="noreferrer"
                className="btn gold btn-sm"
              >
                <WhatsAppIcon size={15} />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>

          <FaqAccordion items={itemsFaq.slice(0, 5)} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">08 / Lokasi Kami</span>
              <h2>Kantor &amp; Pool Resmi</h2>
              <p>Kunjungi kantor operasional kami atau hubungi tim admin untuk konsultasi perjalanan Anda.</p>
            </div>
          </div>
          <LocationMap
            lat={Number(s?.map_lat || OFFICIAL_MAP_LAT)}
            lng={Number(s?.map_lng || OFFICIAL_MAP_LNG)}
            address={s?.address || OFFICIAL_ADDRESS}
            phone={cleanWa}
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="cta-banner cta-concierge">
            <div className="cta-concierge-copy">
              <span className="cta-live-pill">
                <span className="wa-status-pulse" /> Admin HIFARA · Online 24/7
              </span>
              <h2>Mau Jalan ke Mana Hari Ini?</h2>
              <p>
                Pilih mobil yang Anda butuhkan atau tanya langsung ke admin kami - kami siap bantu aturkan.
              </p>
            </div>
            <div className="cta-concierge-actions">
              <Btn href="/reservasi" kind="gold btn-shine">
                Reservasi Online →
              </Btn>
              <a
                href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                  'Halo Admin HIFARA, saya ingin konsultasi sewa mobil.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn outline"
              >
                <WhatsAppIcon size={15} />
                <span>Chat WhatsApp Admin</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


export async function PublicPage({ path, q }: { path: string[]; q: Search }) {
  const p = path[0] || '';
  const id = path[1];
  let body: React.ReactNode;

  if (!p) {
    body = <Home />;
  } else if (p === 'reservasi' && id === 'berhasil') {
    const s = await settings();
    const kode = val(q, 'kode');
    const nama = val(q, 'nama');
    const waUser = val(q, 'wa');
    const armada = val(q, 'armada');
    const paket = val(q, 'paket');
    const total = Number(val(q, 'total') || 0);
    const dp = Number(val(q, 'dp') || 0);
    const status = val(q, 'status') || 'menunggu_dp';
    const adminWa = s?.phone && /^62\d{7,14}$/.test(s.phone) ? s.phone : '6281242099798';
    const confirmWaUrl = `https://wa.me/${adminWa}?text=${encodeURIComponent(
      `Halo Admin HIFARA, saya *${nama || 'Pemesan'}* baru saja membuat pesanan tanpa login.\nKode Booking: *${kode}*\nArmada: ${armada}\nPaket: ${paket}\nEstimasi Total: ${rupiah(total)} (DP: ${rupiah(dp)})\nMohon diproses dan konfirmasi pembayaran.`
    )}`;

    body = (
      <>
        <PageHero
          eyebrow="Pesanan Berhasil Diterima"
          title={`Kode Booking: ${kode || 'HIFARA'}`}
          desc="Pesanan Anda sudah tercatat di sistem HIFARA. Simpan kode booking Anda untuk pelacakan & konfirmasi pembayaran."
        />
        <section className="section">
          <div className="wrap">
            <div className="card receipt-card">
              <div className="receipt-head">
                <div>
                  <span className="eyebrow">Ringkasan Pesanan Tamu</span>
                  <h2>{armada || 'Armada HIFARA'}</h2>
                  <p style={{ marginBottom: 0 }}>{paket}</p>
                </div>
                <Status value={status} />
              </div>

              <div className="spec-grid-4">
                <div className="spec-box">
                  <small>Kode Reservasi</small>
                  <strong>{kode || '-'}</strong>
                </div>
                <div className="spec-box">
                  <small>Pemesan</small>
                  <strong>{nama || 'Tamu HIFARA'}</strong>
                </div>
                <div className="spec-box">
                  <small>Total Estimasi</small>
                  <strong>{total > 0 ? rupiah(total) : 'Menunggu Penawaran'}</strong>
                </div>
                <div className="spec-box">
                  <small>DP Pembayaran</small>
                  <strong>{dp > 0 ? rupiah(dp) : 'Sesuai Penawaran'}</strong>
                </div>
              </div>

              {s?.bank_details && (
                <div className="receipt-bank">
                  <small>Instruksi Pembayaran Rekening Resmi</small>
                  <p className="pre" style={{ marginBottom: 0 }}>{s.bank_details}</p>
                </div>
              )}

              <div className="actions" style={{ marginTop: 22 }}>
                <a href={confirmWaUrl} target="_blank" rel="noreferrer" className="btn gold btn-shine">
                  Konfirmasi &amp; Kirim Bukti ke WA Admin →
                </a>
                {kode && <CopyTextButton value={kode} label="Salin Kode Booking" className="btn light" />}
                <Btn href={`/lacak-reservasi?kode=${encodeURIComponent(kode)}&wa=${encodeURIComponent(waUser)}`} kind="light">
                  Lacak Status Pesanan
                </Btn>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  } else if (p === 'booking') {
    const [dbFleet, dbAddons, s, me] = await Promise.all([
      list('fleet'),
      publicAddonsList(),
      settings(),
      identity(),
    ]);
    const vehicles = buildCatalogVehicles(dbFleet.filter((x) => x.active));
    const cleanWa = resolveAdminWa(s?.phone);

    if (id) {
      const vehicle = vehicles.find((v) => v.slug === id || v.dbId === id || v.id === id);
      if (!vehicle) notFound();

      // Use actual active DB addons when configured; fallback to showcaseAddons only if DB is not configured
      const activeDbAddons = dbAddons.filter((x) => x.active);
      const addonOptions: PublicAddonOption[] = configured()
        ? activeDbAddons.map((a) => ({
            id: String(a.id),
            name: String(a.name),
            category: 'Layanan Tambahan',
            description: String(a.description || ''),
          }))
        : showcaseAddons.map((a) => ({
            id: a.id,
            name: a.name,
            category: a.category,
            description: a.description,
          }));

      body = (
        <>
          <PageHero
            eyebrow={`Booking Unit · ${vehicle.categoryLabel}`}
            title={vehicle.name}
            desc="Lengkapi detail perjalanan Anda di bawah ini. Ketersediaan unit dan penawaran harga akan dikonfirmasi langsung via WhatsApp."
            bgImage={vehicle.image}
            actions={
              <Btn href="/armada" kind="outline">
                ← Pilih Unit Lainnya
              </Btn>
            }
          />
          <section className="section">
            <div className="wrap">
              <UnitBookingClient
                vehicle={vehicle}
                allVehicles={vehicles}
                addons={addonOptions}
                waPhone={cleanWa}
                prefillUser={
                  me
                    ? {
                        name: me.profile?.name || '',
                        phone: me.profile?.phone || '',
                        email: me.user?.email || '',
                      }
                    : undefined
                }
              />
            </div>
          </section>
        </>
      );
    } else {
      body = (
        <>
          <PageHero
            eyebrow="Booking Unit HIFARA"
            title="Pilih Kendaraan untuk Mulai Booking"
            desc="Pilih unit Toyota Alphard atau Hiace Premio yang sesuai dengan kebutuhan perjalanan Anda. Standar sewa 12 jam per hari."
          />
          <section className="section">
            <div className="wrap">
              <FleetCatalog vehicles={vehicles} showFilter waPhone={cleanWa} />
            </div>
          </section>
        </>
      );
    }
  } else if (p === 'reservasi') {
    const [dbFleet, s] = await Promise.all([list('fleet'), settings()]);
    const vehicles = buildCatalogVehicles(dbFleet.filter((x) => x.active));
    const cleanWa = resolveAdminWa(s?.phone);
    const reqFleet = val(q, 'fleet');
    if (reqFleet) {
      const matched = vehicles.find((v) => v.dbId === reqFleet || v.slug === reqFleet || v.id === reqFleet);
      if (matched) redirect(`/booking/${matched.slug}`);
    }
    body = (
      <>
        <PageHero
          eyebrow="Reservasi & Konsultasi · Medan"
          title="Rencanakan Perjalanan Anda"
          desc="Konsultasikan rute dan tanggal perjalanan Anda, atau pilih langsung unit kendaraan untuk mengajukan pengecekan ketersediaan via WhatsApp."
        />
        <section className="section" style={{ paddingBottom: 20 }}>
          <div className="wrap">
            <TripPlannerDock waPhone={cleanWa} />
          </div>
        </section>
        <section className="section" style={{ paddingTop: 20 }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Atau Pilih Unit Langsung</span>
                <h2>Klik Booking Unit untuk Mengisi Formulir</h2>
                <p>Durasi sewa standar 12 jam per hari bersama driver profesional HIFARA.</p>
              </div>
            </div>
            <FleetCatalog vehicles={vehicles} showFilter waPhone={cleanWa} />
          </div>
        </section>
      </>
    );
  } else if (p === 'lacak-reservasi') {
    const [a, s] = await Promise.all([identity(), settings()]);
    const kode = val(q, 'kode');
    const wa = val(q, 'wa');
    let receipt: Row | null = null;
    let searched = false;
    if (kode && wa && configured()) {
      searched = true;
      const client = await db();
      const { data } = await client.rpc('guest_booking_receipt', { p_code: kode, p_phone: wa });
      receipt = (data as Row) || null;
    }
    const adminWa = s?.phone && /^62\d{7,14}$/.test(s.phone) ? s.phone : '6281242099798';

    body = (
      <>
        <PageHero
          eyebrow="Pelacakan Pesanan"
          title="Lacak Status Reservasi Anda"
          desc="Masukkan Kode Booking (contoh: HFR-...) dan Nomor WhatsApp yang Anda gunakan saat memesan."
          actions={
            a && a.profile?.role !== 'admin' ? (
              <Btn href="/akun/reservasi" kind="gold">
                Buka Riwayat di Dashboard Saya
              </Btn>
            ) : undefined
          }
        />
        <section className="section">
          <div className="wrap" style={{ maxWidth: 760 }}>
            <form className="card form" method="get" action="/lacak-reservasi">
              <h3>Cari Pesanan Tanpa Login</h3>
              <div className="two">
                <Input name="kode" label="Kode Booking" value={kode} placeholder="Contoh: HFR-1A2B3C4D5E6F" required />
                <Input name="wa" label="Nomor WhatsApp Pemesan" type="tel" value={wa} placeholder="Contoh: 0812xxxxxxxx" required />
              </div>
              <button className="btn gold btn-shine" type="submit">
                Cek Status Pesanan
              </button>
            </form>

            {searched && !receipt && (
              <div className="alert">
                Pesanan tidak ditemukan. Pastikan Kode Booking dan Nomor WhatsApp sesuai dengan data saat pemesanan.
              </div>
            )}

            {receipt && (
              <div className="card receipt-card" style={{ marginTop: 20 }}>
                <div className="receipt-head">
                  <div>
                    <span className="eyebrow">Hasil Pelacakan · {receipt.code}</span>
                    <h2>{receipt.fleet}</h2>
                    <p style={{ marginBottom: 0 }}>{receipt.package} · {receipt.passengers} penumpang</p>
                  </div>
                  <Status value={receipt.status} />
                </div>
                <p><strong>Pemesan:</strong> {receipt.guest_name} ({receipt.guest_phone})</p>
                <p><strong>Jadwal:</strong> {waktu(receipt.start_at)} – {waktu(receipt.end_at)}</p>
                <p><strong>Penjemputan:</strong> {receipt.pickup}</p>
                <p><strong>Tujuan:</strong> {receipt.destination}</p>
                <p className="pre"><strong>Keterangan:</strong> {receipt.notes}</p>
                <div className="spec-grid-4">
                  <div className="spec-box">
                    <small>Total</small>
                    <strong>{Number(receipt.total) > 0 ? rupiah(receipt.total) : 'Menunggu Penawaran'}</strong>
                  </div>
                  <div className="spec-box">
                    <small>DP</small>
                    <strong>{Number(receipt.dp) > 0 ? rupiah(receipt.dp) : '-'}</strong>
                  </div>
                </div>
                <div className="actions">
                  <a
                    href={`https://wa.me/${adminWa}?text=${encodeURIComponent(
                      `Halo Admin HIFARA, saya ingin menanyakan pesanan *${receipt.code}* atas nama *${receipt.guest_name}*.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn gold"
                  >
                    <WhatsAppIcon size={15} />
                    <span>Hubungi Admin via WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>
      </>
    );
  } else if (p === 'armada') {
    await syncOfficialMercedesVisual();
    const [dbFleet, s] = await Promise.all([list('fleet'), settings()]);
    const vehicles = buildCatalogVehicles(dbFleet.filter((x) => x.active));
    const cleanWa = resolveAdminWa(s?.phone);

    if (id) {
      const vehicle = vehicles.find((v) => v.slug === id);
      if (!vehicle) notFound();
      const others = vehicles.filter((v) => v.slug !== vehicle.slug);
      const bookingHref = `/booking/${vehicle.slug}`;
      const priceWaHref = buildPriceInquiryUrl(cleanWa, vehicle.name);

      body = (
        <>
          <PageHero
            eyebrow={`Armada / ${vehicle.categoryLabel} · ${vehicle.badge}`}
            title={vehicle.name}
            desc={vehicle.subtitle}
            bgImage={vehicle.image}
            actions={
              <>
                <Btn href={bookingHref} kind="gold btn-shine">
                  Booking Unit
                </Btn>
                <a href={priceWaHref} target="_blank" rel="noreferrer" className="btn wa-price-btn">
                  <WhatsAppIcon size={15} />
                  <span>Chat untuk Info Harga</span>
                </a>
                <Btn href="/armada" kind="outline">
                  ← Kembali ke Katalog
                </Btn>
              </>
            }
          />
          <section className="section">
            <div className="wrap detail-layout">
              <VehicleGallery photos={vehicle.gallery} title={vehicle.name} />

              <div className="card">
                <span className="eyebrow">Spesifikasi Utama</span>
                <h2>{vehicle.name}</h2>
                <p>{vehicle.description}</p>

                <div className="spec-grid-4">
                  <div className="spec-box">
                    <small>Kapasitas</small>
                    <strong>{vehicle.capacityLabel || `${vehicle.capacity} Penumpang`}</strong>
                  </div>
                  <div className="spec-box">
                    <small>Bagasi</small>
                    <strong>{vehicle.luggage}</strong>
                  </div>
                  <div className="spec-box">
                    <small>Transmisi</small>
                    <strong>{vehicle.transmission}</strong>
                  </div>
                  <div className="spec-box">
                    <small>Tahun Armada</small>
                    <strong>{vehicle.year}</strong>
                  </div>
                </div>

                <div className="ub-std-banner" style={{ marginTop: 16 }}>
                  <strong>Standar Sewa 12 Jam / Hari:</strong> Durasi sewa standar adalah 12 jam per
                  hari. Untuk kebutuhan di luar durasi tersebut, silakan konsultasikan dengan admin
                  kami.
                </div>

                <div className="fleet-foot fleet-foot-wa" style={{ marginTop: 18 }}>
                  <a href={priceWaHref} target="_blank" rel="noreferrer" className="btn wa-price-btn">
                    <WhatsAppIcon size={15} />
                    <span>Chat untuk Info Harga</span>
                  </a>
                  <Btn href={bookingHref} kind="gold btn-shine">
                    Booking Unit
                  </Btn>
                </div>

                <div style={{ marginTop: 20 }}>
                  <small className="muted" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Ideal Untuk
                  </small>
                  <div className="tag-row">
                    {vehicle.idealFor.map((tag) => (
                      <span className="tag-chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section section-warm">
            <div className="wrap grid-3">
              <div className="card">
                <span className="eyebrow">Kenyamanan Kabin</span>
                <h3>Fasilitas Kendaraan</h3>
                <ul className="check-list">
                  {vehicle.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
              <div className="card">
                <span className="eyebrow">Standar HIFARA</span>
                <h3>Sudah Termasuk</h3>
                <ul className="check-list">
                  {vehicle.included.map((inc) => (
                    <li key={inc}>{inc}</li>
                  ))}
                </ul>
              </div>
              <div className="card">
                <span className="eyebrow">Transparansi Layanan</span>
                <h3>Belum Termasuk</h3>
                <ul className="exclude-list">
                  {vehicle.excluded.map((exc) => (
                    <li key={exc}>{exc}</li>
                  ))}
                </ul>
                <div className="actions" style={{ marginTop: 22 }}>
                  <Btn href={bookingHref} kind="gold">
                    Booking Unit Ini
                  </Btn>
                  <Btn href="/perusahaan" kind="light">
                    Korporat
                  </Btn>
                </div>
              </div>
            </div>
          </section>

          {others.length > 0 && (
            <section className="section">
              <div className="wrap">
                <div className="section-head">
                  <div>
                    <span className="eyebrow">Pilihan Lainnya</span>
                    <h2>Bandingkan Armada HIFARA Lainnya</h2>
                  </div>
                </div>
                <FleetCatalog vehicles={others} showFilter={false} waPhone={cleanWa} />
              </div>
            </section>
          )}
        </>
      );
    } else {
      body = (
        <>
          <PageHero
            eyebrow="Katalog Armada HIFARA"
            title="Toyota Alphard & Hiace Premio VIP"
            desc="Durasi sewa standar adalah 12 jam per hari. Untuk kebutuhan di luar durasi tersebut, silakan konsultasikan dengan admin kami."
          />
          <section className="section">
            <div className="wrap">
              <FleetCatalog vehicles={vehicles} showFilter waPhone={cleanWa} />
            </div>
          </section>
        </>
      );
    }
  } else if (p === 'paket-rental') {
    const [dbPackages, s] = await Promise.all([publicPackagesList(), settings()]);
    const cleanWa = resolveAdminWa(s?.phone);
    const pkgs = buildPackages(dbPackages.filter((x) => x.active));
    const filtered = id ? pkgs.filter((x) => x.slug === id) : pkgs;
    if (id && !filtered.length) notFound();

    body = (
      <>
        <PageHero
          eyebrow="Layanan Perjalanan HIFARA"
          title={id ? filtered[0].name : 'Layanan Eksklusif Sesuai Agenda Anda'}
          desc="Setiap perjalanan disiapkan khusus dengan armada bersih terawat dan driver profesional. Konsultasikan kebutuhan perjalanan Anda bersama tim kami."
        />
        <section className="section">
          <div className="wrap pkg-exclusive-grid is-three-col">
            {filtered.map((pkg, idx) => (
              <ExclusivePackageCard
                key={pkg.slug}
                pkg={pkg}
                index={idx}
                waPhone={cleanWa}
                fullFeatures
              />
            ))}
          </div>
        </section>
      </>
    );
  } else if (p === 'promo') {
    await ensureInitialPromosSeeded();
    const [dbContent, s] = await Promise.all([list('content'), settings()]);
    const cleanWa = resolveAdminWa(s?.phone);
    const activePromos = extractPromosFromContent(dbContent).filter((item) => item.active);
    const spotlightPromo = activePromos.find((item) => item.showInHero) || activePromos[0] || null;
    const otherPromos = spotlightPromo
      ? activePromos.filter((item) => (item.id || item.slug) !== (spotlightPromo.id || spotlightPromo.slug))
      : [];

    body = (
      <>
        <PageHero
          eyebrow="Campaign & Penawaran Spesial"
          title="Promo Eksklusif HIFARA"
          desc="Temukan penawaran spesial perjalanan VIP, Luxury Wedding Car, hingga Paket Wisata Eksklusif - salin kode voucher dan klaim langsung via WhatsApp."
          bgImage={spotlightPromo?.imageUrl || '/images/promo/promo-vip-campaign.jpg'}
          actions={
            <>
              <Btn href="/armada" kind="gold btn-shine">
                Lihat Pilihan Armada
              </Btn>
              <a
                href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                  'Halo Admin HIFARA, saya ingin menanyakan promo aktif yang tersedia saat ini.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn wa-price-btn"
              >
                <WhatsAppIcon size={15} />
                <span>Tanya Promo via WA</span>
              </a>
            </>
          }
        />

        <section className="section promo-hub-section">
          <div className="wrap">
            {/* Top Quick-Stat Strip */}
            <div className="promo-hub-strip">
              <div className="promo-hub-stat">
                <span className="promo-hub-dot" aria-hidden="true" />
                <div>
                  <strong>{activePromos.length} Promo Aktif</strong>
                  <small>Berlaku untuk reservasi langsung &amp; resmi</small>
                </div>
              </div>
              <div className="promo-hub-stat">
                <span className="promo-hub-ico" aria-hidden="true">✦</span>
                <div>
                  <strong>Klaim Instan via Voucher</strong>
                  <small>Salin kode promo &amp; kirim ke WhatsApp Admin</small>
                </div>
              </div>
              <div className="promo-hub-stat">
                <span className="promo-hub-ico" aria-hidden="true">24</span>
                <div>
                  <strong>Layanan Konfirmasi 24/7</strong>
                  <small>Tim admin siap bantu hitung estimasi terbaik</small>
                </div>
              </div>
            </div>

            {activePromos.length > 0 && spotlightPromo ? (
              <>
                {/* Featured Spotlight Campaign */}
                <div className="promo-block-head">
                  <span className="eyebrow">★ Penawaran Unggulan</span>
                  <h2>Highlight Promo Bulan Ini</h2>
                </div>

                {(() => {
                  const spWaHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(spotlightPromo.waMessage)}`;
                  return (
                    <article
                      id={spotlightPromo.slug}
                      className="promo-spotlight-card"
                    >
                      <div className="promo-spotlight-visual">
                        <img
                          src={spotlightPromo.imageUrl}
                          alt={spotlightPromo.title}
                          className="promo-fullbleed-img"
                          loading="eager"
                        />
                        <div className="promo-visual-scrim" aria-hidden="true" />
                        <div className="promo-visual-top">
                          <span className="viet-ribbon-tag">
                            <span className="hero-promo-live-dot" aria-hidden="true" />
                            {spotlightPromo.badge || 'PROMO TERSEDIA'}
                          </span>
                          <span className="promo-highlight-chip">★ Highlight Utama</span>
                        </div>
                        <div className="promo-visual-bottom">
                          <div className="promo-card-3d-badge is-inline-dock">
                            <span className="promo-3d-shine" aria-hidden="true" />
                            <span className="promo-3d-kicker">✦ HOT DEAL</span>
                            <strong className="promo-3d-value">
                              {spotlightPromo.discountLabel || 'Penawaran Spesial'}
                            </strong>
                          </div>
                        </div>
                      </div>

                      <div className="promo-spotlight-body">
                        <div className="promo-public-meta">
                          <span className="promo-valid-pill">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect x="3" y="4" width="18" height="18" rx="2" />
                              <path d="M16 2v4M8 2v4M3 10h18" />
                            </svg>
                            <span>Berlaku s/d {formatPromoValidDate(spotlightPromo.validUntil)}</span>
                          </span>
                        </div>

                        <h3>{spotlightPromo.title}</h3>
                        <p className="promo-public-sub">{spotlightPromo.subtitle}</p>
                        {spotlightPromo.description && (
                          <p className="promo-public-desc">{spotlightPromo.description}</p>
                        )}

                        {spotlightPromo.promoCode && (
                          <div className="promo-voucher-ticket">
                            <div className="promo-voucher-left">
                              <small>KODE VOUCHER PROMO</small>
                              <strong>{spotlightPromo.promoCode}</strong>
                            </div>
                            <CopyTextButton
                              value={spotlightPromo.promoCode}
                              label="Salin Kode"
                              className="btn gold btn-xs"
                            />
                          </div>
                        )}

                        {spotlightPromo.terms.length > 0 && (
                          <div className="promo-terms-box">
                            <small>Syarat &amp; Ketentuan</small>
                            <ul className="check-list">
                              {spotlightPromo.terms.map((t) => (
                                <li key={t}>{t}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="promo-public-actions">
                          <a
                            href={spWaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn gold btn-shine"
                          >
                            <WhatsAppIcon size={16} />
                            <span>{spotlightPromo.ctaLabel || 'Klaim Promo via WA'}</span>
                          </a>
                          <Btn href="/booking" kind="light">
                            Booking Unit Sekarang
                          </Btn>
                        </div>
                      </div>
                    </article>
                  );
                })()}

                {/* Secondary Active Promos in 2-Column Modern Grid */}
                {otherPromos.length > 0 && (
                  <div className="promo-more-wrap">
                    <div className="promo-block-head">
                      <span className="eyebrow">Pilihan Lainnya</span>
                      <h2>Campaign Promo Aktif Lainnya</h2>
                    </div>

                    <div className="promo-modern-grid">
                      {otherPromos.map((pr) => {
                        const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(pr.waMessage)}`;
                        return (
                          <article
                            key={pr.id || pr.slug}
                            id={pr.slug}
                            className="promo-modern-card"
                          >
                            <div className="promo-modern-media">
                              <img
                                src={pr.imageUrl}
                                alt={pr.title}
                                className="promo-fullbleed-img"
                                loading="lazy"
                              />
                              <div className="promo-visual-scrim" aria-hidden="true" />
                              <div className="promo-visual-top">
                                <span className="viet-ribbon-tag">
                                  <span className="hero-promo-live-dot" aria-hidden="true" />
                                  {pr.badge || 'PROMO TERSEDIA'}
                                </span>
                              </div>
                              <div className="promo-visual-bottom">
                                <div className="promo-card-3d-badge is-inline-dock is-compact-badge">
                                  <span className="promo-3d-shine" aria-hidden="true" />
                                  <span className="promo-3d-kicker">✦ HOT DEAL</span>
                                  <strong className="promo-3d-value">
                                    {pr.discountLabel || 'Penawaran Spesial'}
                                  </strong>
                                </div>
                              </div>
                            </div>

                            <div className="promo-modern-body">
                              <div className="promo-public-meta">
                                <span className="promo-valid-pill">
                                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <rect x="3" y="4" width="18" height="18" rx="2" />
                                    <path d="M16 2v4M8 2v4M3 10h18" />
                                  </svg>
                                  <span>Berlaku s/d {formatPromoValidDate(pr.validUntil)}</span>
                                </span>
                              </div>

                              <h3>{pr.title}</h3>
                              <p className="promo-public-sub">{pr.subtitle}</p>
                              {pr.description && <p className="promo-public-desc">{pr.description}</p>}

                              {pr.promoCode && (
                                <div className="promo-voucher-ticket is-compact">
                                  <div className="promo-voucher-left">
                                    <small>KODE PROMO</small>
                                    <strong>{pr.promoCode}</strong>
                                  </div>
                                  <CopyTextButton
                                    value={pr.promoCode}
                                    label="Salin"
                                    className="btn gold btn-xs"
                                  />
                                </div>
                              )}

                              {pr.terms.length > 0 && (
                                <ul className="promo-mini-terms">
                                  {pr.terms.slice(0, 3).map((t) => (
                                    <li key={t}>{t}</li>
                                  ))}
                                </ul>
                              )}

                              <div className="promo-public-actions" style={{ marginTop: 'auto' }}>
                                <a
                                  href={waHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn gold btn-shine btn-sm"
                                >
                                  <WhatsAppIcon size={15} />
                                  <span>{pr.ctaLabel || 'Klaim via WA'}</span>
                                </a>
                                <Btn href="/booking" kind="light btn-sm">
                                  Booking Unit
                                </Btn>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 3-Step Promo Claim Guide */}
                <div className="promo-how-box">
                  <div className="promo-how-head">
                    <span className="eyebrow">Panduan Singkat</span>
                    <h3>Cara Mudah Klaim Promo HIFARA</h3>
                  </div>
                  <div className="promo-how-grid">
                    <div className="promo-how-step">
                      <span className="promo-how-num">01</span>
                      <div>
                        <strong>Pilih Promo &amp; Salin Kode</strong>
                        <p>Tentukan penawaran yang sesuai agenda perjalanan Anda lalu klik tombol Salin pada tiket voucher.</p>
                      </div>
                    </div>
                    <div className="promo-how-step">
                      <span className="promo-how-num">02</span>
                      <div>
                        <strong>Konfirmasi Jadwal via WA</strong>
                        <p>Klik tombol klaim WhatsApp atau sertakan kode promo saat mengisi formulir booking unit online.</p>
                      </div>
                    </div>
                    <div className="promo-how-step">
                      <span className="promo-how-num">03</span>
                      <div>
                        <strong>Nikmati Potongan Resmi</strong>
                        <p>Tim admin langsung memverifikasi ketersediaan unit dan menerbitkan invoice resmi dengan harga promo.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="card" style={{ textAlign: 'center', padding: '44px 24px' }}>
                <span className="eyebrow">Informasi Promo</span>
                <h3>Belum Ada Campaign Promo Aktif Saat Ini</h3>
                <p style={{ maxWidth: 520, margin: '8px auto 20px' }}>
                  Hubungi admin HIFARA untuk mendapatkan penawaran tarif terbaik sesuai rute, durasi, dan armada pilihan Anda.
                </p>
                <a
                  href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                    'Halo Admin HIFARA, saya ingin menanyakan tarif terbaik untuk sewa armada.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn gold btn-shine"
                >
                  <WhatsAppIcon size={16} />
                  <span>Konsultasi via WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </section>
      </>
    );
  } else if (p === 'dokumentasi') {
    permanentRedirect('/layanan-tambahan');
  } else if (p === 'layanan-tambahan') {
    const [dbAddons, s] = await Promise.all([publicAddonsList(), settings()]);
    const cleanWa = resolveAdminWa(s?.phone);
    const addons = buildAddons(dbAddons.filter((x) => x.active));

    body = (
      <>
        <PageHero
          eyebrow="Layanan Tambahan"
          title="Foto, Video, dan Drone"
          desc="Satu layanan dokumentasi profesional lengkap untuk mengabadikan perjalanan wisata, mobilitas bisnis, hingga acara wedding Anda."
        />
        <section className="section">
          <div className="wrap">
            {addons.slice(0, 1).map((a) => (
              <article className="addon-single-showcase" key={a.id}>
                <div className="addon-single-media addon-collage-media">
                  <div className="addon-collage-hero">
                    <img src={a.image} alt={a.name} />
                    <span className="glass-badge badge-gold">{a.category}</span>
                  </div>
                  <div className="addon-collage-strip" aria-label="Peralatan dokumentasi profesional HIFARA">
                    <figure className="addon-collage-tile">
                      <img
                        src="/images/addons/gear-camera.jpg"
                        alt="Kamera Fotografi Profesional"
                        loading="lazy"
                      />
                      <figcaption className="addon-collage-tag">
                        <span>Foto Pro</span>
                      </figcaption>
                    </figure>
                    <figure className="addon-collage-tile">
                      <img
                        src="/images/addons/gear-cinema.jpg"
                        alt="Rig Video Cinematik & Gimbal"
                        loading="lazy"
                      />
                      <figcaption className="addon-collage-tag">
                        <span>Video Cinematik</span>
                      </figcaption>
                    </figure>
                    <figure className="addon-collage-tile">
                      <img
                        src="/images/addons/gear-drone-rc.jpg"
                        alt="Kontrol Aerial Drone 4K Travel Car"
                        loading="lazy"
                      />
                      <figcaption className="addon-collage-tag">
                        <span>Drone 4K</span>
                      </figcaption>
                    </figure>
                  </div>
                </div>
                <div className="addon-single-body">
                  <span className="addon-avail-pill">1 Layanan Langsung · All-In Dokumentasi</span>
                  <h3>{a.name}</h3>
                  <p>{a.description}</p>
                  <ul className="check-list addon-single-list">
                    {a.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <div className="addon-single-actions">
                    <a
                      href={buildPriceInquiryUrl(cleanWa, a.name)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn wa-price-btn"
                    >
                      <WhatsAppIcon size={16} />
                      <span>Konsultasi &amp; Info Harga</span>
                    </a>
                    <Btn href="/booking" kind="gold btn-shine">
                      Booking Unit + Dokumentasi
                    </Btn>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </>
    );
  } else if (p === 'mitra') {
    redirect('/akun/mitra');
  } else if (p === 'kemitraan-r2r') {
    const [a, s] = await Promise.all([identity(), settings()]);
    const cleanWa = resolveAdminWa(s?.phone);
    const partner = a ? await getR2RPartnerByUserId(a.user.id) : null;
    const isAdminUser = a?.profile?.role === 'admin';
    const r2rWaUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
      'Halo Admin HIFARA, saya ingin bertanya mengenai program Kemitraan R2R (Rental to Rental).'
    )}`;

    body = (
      <>
        <PageHero
          eyebrow="Program Kemitraan B2B · Rental to Rental"
          title="Kemitraan R2R HIFARA"
          desc="Khusus pelaku usaha rental & travel: booking langsung unit armada HIFARA yang tersedia, pantau riwayat pemakaian unit, dan kelola tagihan dalam satu dashboard khusus."
          bgImage="/images/promo/promo-vip-campaign.jpg"
          actions={
            <>
              {partner?.status === 'approved' ? (
                <Btn href="/akun/mitra" kind="gold btn-shine">
                  Buka Dashboard Mitra R2R →
                </Btn>
              ) : (
                <Btn href="#form-kemitraan-r2r" kind="gold btn-shine">
                  Ajukan Kemitraan R2R
                </Btn>
              )}
              <a
                href={r2rWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn outline"
              >
                <WhatsAppIcon size={15} />
                <span>Konsultasi Kemitraan WA</span>
              </a>
            </>
          }
        />

        <section className="section">
          <div className="wrap r2r-public-grid">
            <div className="r2r-public-info">
              <span className="eyebrow">Skema Kerja Sama R2R</span>
              <h2>Akses Langsung Unit HIFARA untuk Rekanan Rental &amp; Travel</h2>
              <p>
                Status Mitra R2R beroperasi setara pelanggan prioritas dengan{' '}
                <strong>Dashboard Khusus Mitra R2R</strong>. Sistem HIFARA fokus penuh pada
                penyediaan armada dan penagihan langsung antara <strong>HIFARA</strong> dan{' '}
                <strong>Mitra R2R</strong> tanpa mencampuri transaksi Anda dengan pelanggan akhir.
              </p>

              <div className="r2r-benefit-list">
                <div className="r2r-benefit-item">
                  <span className="r2r-step-num">01</span>
                  <div>
                    <strong>Booking Langsung Unit Tersedia</strong>
                    <p>
                      Cek jadwal dan pesan langsung Hiace Premio, Alphard / Vellfire, Innova Reborn
                      / Zenix, hingga Mercedes-Benz melalui dashboard khusus mitra.
                    </p>
                  </div>
                </div>

                <div className="r2r-benefit-item">
                  <span className="r2r-step-num">02</span>
                  <div>
                    <strong>Monitoring Pemakaian &amp; Riwayat Unit</strong>
                    <p>
                      Lihat unit yang sedang dirental dari HIFARA, jadwal operasional, driver
                      bertugas, hingga seluruh riwayat pemakaian unit secara rapi.
                    </p>
                  </div>
                </div>

                <div className="r2r-benefit-item">
                  <span className="r2r-step-num">03</span>
                  <div>
                    <strong>Tagihan &amp; Status Pembayaran Transparan</strong>
                    <p>
                      Pantau beban biaya / utang kemitraan secara real-time dengan status jelas (
                      <strong>Pending</strong>, <strong>Menunggu Validasi</strong>,{' '}
                      <strong>Paid</strong>, dan <strong>Overdue</strong>) serta validasi langsung
                      oleh Admin HIFARA.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card r2r-apply-card" id="form-kemitraan-r2r">
              {!a ? (
                <div className="r2r-login-gate">
                  <span className="eyebrow">Langkah 1 · Akses Akun</span>
                  <h3>Login atau Daftar Akun Terlebih Dahulu</h3>
                  <p>
                    Untuk mengajukan Kemitraan R2R dan mendapatkan akses Dashboard Khusus Mitra R2R
                    setelah disetujui Admin HIFARA, silakan masuk ke akun Anda terlebih dahulu.
                  </p>
                  <div className="actions">
                    <Btn href="/masuk?next=/kemitraan-r2r" kind="gold btn-shine">
                      Masuk untuk Ajukan R2R →
                    </Btn>
                    <Btn href="/daftar?next=/kemitraan-r2r" kind="light">
                      Daftar Akun Baru
                    </Btn>
                  </div>
                </div>
              ) : isAdminUser ? (
                <div className="r2r-login-gate">
                  <span className="eyebrow">Akses Administrator</span>
                  <h3>Kelola Pengajuan &amp; Monitoring Mitra R2R</h3>
                  <p>
                    Anda sedang login sebagai Admin HIFARA. Kelola persetujuan mitra baru, monitor
                    pemakaian unit, dan validasi pembayaran R2R di Dashboard Admin.
                  </p>
                  <div className="actions">
                    <Btn href="/admin/mitra-r2r" kind="gold btn-shine">
                      Buka Panel Admin Mitra R2R →
                    </Btn>
                  </div>
                </div>
              ) : partner?.status === 'approved' ? (
                <div className="r2r-login-gate">
                  <span className="r2r-live-badge">
                    <span className="r2r-live-dot" aria-hidden="true" />
                    Mitra R2R Aktif · Disetujui
                  </span>
                  <h3 style={{ marginTop: 12 }}>{partner.companyName}</h3>
                  <p>
                    Kemitraan R2R Anda telah disetujui dengan termin pembayaran{' '}
                    <strong>H+{partner.paymentTermDays}</strong>. Anda dapat langsung membooking
                    unit dan memantau tagihan di Dashboard Mitra R2R.
                  </p>
                  <div className="actions">
                    <Btn href="/akun/mitra" kind="gold btn-shine">
                      Masuk ke Dashboard Mitra R2R →
                    </Btn>
                  </div>
                </div>
              ) : partner?.status === 'pending' ? (
                <div className="r2r-login-gate">
                  <span className="r2r-bill-pill is-menunggu_validasi">
                    {r2rPartnerStatusLabel(partner.status)}
                  </span>
                  <h3 style={{ marginTop: 12 }}>Pengajuan Kemitraan Sedang Diproses</h3>
                  <p>
                    Terima kasih, pengajuan untuk <strong>{partner.companyName}</strong> telah kami
                    terima dan sedang dalam proses verifikasi oleh Admin HIFARA.
                  </p>
                  <div className="actions">
                    <Btn href="/akun/mitra" kind="light">
                      Pantau Status di Portal Akun
                    </Btn>
                    <a href={r2rWaUrl} target="_blank" rel="noreferrer" className="btn gold btn-sm">
                      <WhatsAppIcon size={15} />
                      <span>Konfirmasi ke Admin WA</span>
                    </a>
                  </div>
                </div>
              ) : partner?.status === 'suspended' ? (
                <div className="r2r-login-gate">
                  <span className="r2r-bill-pill is-overdue">Ditangguhkan</span>
                  <h3 style={{ marginTop: 12 }}>Akses Kemitraan Sedang Ditangguhkan</h3>
                  <p>
                    {partner.approvalNote ||
                      'Silakan hubungi Admin HIFARA untuk mengaktifkan kembali kemitraan R2R Anda.'}
                  </p>
                  <div className="actions">
                    <a href={r2rWaUrl} target="_blank" rel="noreferrer" className="btn gold btn-sm">
                      <WhatsAppIcon size={15} />
                      <span>Hubungi Admin HIFARA</span>
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <div style={{ marginBottom: 18 }}>
                    <span className="eyebrow">Formulir Pengajuan Mitra R2R</span>
                    <h3>Daftar sebagai Partner / Mitra R2R</h3>
                    {partner?.status === 'rejected' && (
                      <div className="r2r-overdue-alert" style={{ marginTop: 10 }}>
                        <div>
                          <strong>Pengajuan Sebelumnya Ditolak</strong>
                          <p style={{ marginBottom: 0 }}>
                            {partner.approvalNote ||
                              'Lengkapi kembali data perusahaan Anda dan ajukan ulang.'}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                  <R2RApplicationForm
                    action={r2rPartnerAction}
                    defaultName={a.profile?.name || ''}
                    defaultPhone={a.profile?.phone || ''}
                    defaultEmail={a.user.email || ''}
                    existing={partner}
                    backPath="/kemitraan-r2r"
                  />
                </>
              )}
            </div>
          </div>
        </section>
      </>
    );
  } else if (p === 'perusahaan') {
    const a = await identity();
    const s = await settings();
    const cleanWa = resolveAdminWa(s?.phone);
    const corpWaMsg =
      'Halo Tim Korporat HIFARA, kami ingin berkonsultasi mengenai kebutuhan transportasi perusahaan / kunjungan dinas / kontrak armada di Medan. Mohon informasi layanan dan penawaran resminya.';
    const corpWaUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(corpWaMsg)}`;

    const corpUsps = [
      {
        num: '01',
        title: 'Legalitas Resmi PT & Administrasi Rapi',
        desc: 'Dikelola penuh oleh PT. Hilya Fatiyah Rachmat dengan penawaran resmi, surat jalan, hingga invoice terstruktur yang siap untuk kebutuhan keuangan dan audit kantor.',
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <path d="m9 15 2 2 4-4" />
          </svg>
        ),
      },
      {
        num: '02',
        title: 'Driver Terlatih Standar Protokoler',
        desc: 'Driver berseragam formal, tepat waktu sebelum jadwal, paham etika melayani direksi dan tamu VIP, serta menjaga privasi pembicaraan di dalam kabin.',
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        ),
      },
      {
        num: '03',
        title: 'Armada Terbaru & Unit Cadangan Siaga',
        desc: 'Toyota Alphard & Hiace Premio generasi terbaru yang rutin diservis bengkel resmi. Kami siapkan unit cadangan agar agenda penting perusahaan berjalan tanpa hambatan.',
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 17h14l1-5-2.5-5h-11L4 12z" />
            <circle cx="7.5" cy="17.5" r="1.5" />
            <circle cx="16.5" cy="17.5" r="1.5" />
          </svg>
        ),
      },
      {
        num: '04',
        title: 'Koordinator Khusus (Dedicated PIC)',
        desc: 'Cukup satu jalur komunikasi untuk mengatur penjemputan beberapa mobil, pantauan jadwal pesawat Bandara Kualanamu, hingga penyesuaian rute mendadak.',
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        ),
      },
      {
        num: '05',
        title: 'Skema Fleksibel: Harian hingga Kontrak Bulanan',
        desc: 'Tersedia sewa harian untuk kunjungan singkat, multi-hari untuk perjalanan dinas lintas Sumut, hingga kontrak bulanan berkala untuk operasional direksi.',
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
        ),
      },
      {
        num: '06',
        title: 'Terintegrasi dengan Kru Dokumentasi Resmi',
        desc: 'Butuh laporan visual kunjungan kerja, peresmian proyek, atau corporate gathering? Tim foto, video, dan drone 4K kami siap ikut mendampingi dalam satu koordinasi.',
        icon: (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
        ),
      },
    ];

    const corpScopes = [
      {
        tag: 'Eksekutif & Tamu VIP',
        title: 'Antar-Jemput Direksi & Delegasi KNO',
        desc: 'Penyambutan prioritas di Bandara Internasional Kualanamu langsung menuju hotel, kantor pusat, atau lokasi rapat dengan Toyota Alphard Executive.',
        points: ['Pantauan nomor penerbangan real-time', 'Driver formal siaga sebelum pesawat mendarat', 'Kabin senyap nyaman untuk istirahat atau telepon kerja'],
        img: '/images/hero-alphard.jpg',
      },
      {
        tag: 'Kunjungan Dinas & Proyek',
        title: 'Perjalanan Kerja Lintas Sumatera Utara',
        desc: 'Dukungan armada lega dan prima untuk kunjungan lapangan, survei proyek, atau dinas luar kota ke Berastagi, Pematangsiantar, Parapat, hingga Tebing Tinggi.',
        points: ['Unit Hiace Premio VIP & Executive untuk tim', 'Driver menguasai jalur lintas & medan Sumut', 'Rencana perjalanan multi-hari yang fleksibel'],
        img: '/images/hiace-premio-vip.jpg',
      },
      {
        tag: 'MICE · Konferensi · Gathering',
        title: 'Manajemen Multi-Unit untuk Event Kantor',
        desc: 'Pengaturan konvoi dan jadwal beberapa armada sekaligus untuk seminar, rapat kerja nasional, tamu pembicara, maupun corporate outing.',
        points: ['Alokasi beberapa Alphard & Hiace sekaligus', 'Koordinator lapangan mengatur jam keberangkatan', 'Bisa digabung dengan dokumentasi foto, video & drone'],
        img: '/images/chauffeur-corporate.jpg',
      },
      {
        tag: 'Kemitraan Jangka Panjang',
        title: 'Kontrak Bulanan & Layanan Prioritas',
        desc: 'Solusi hemat waktu untuk perusahaan yang rutin membutuhkan kendaraan operasional direksi atau tamu berkala setiap bulan tanpa pusing perawatan mobil.',
        points: ['Prioritas ketersediaan unit kapan pun dibutuhkan', 'Perawatan, servis & kesiapan unit kami tangani penuh', 'Skema tagihan resmi dan rekap pemakaian rutin'],
        img: '/images/mercedes-benz-sclass.jpg',
      },
    ];

    const corpFlow = [
      {
        num: '01',
        title: 'Kirim Kebutuhan',
        desc: 'Sampaikan jadwal, rute, jumlah tamu/unit, atau agenda acara kantor Anda via WhatsApp atau formulir.',
      },
      {
        num: '02',
        title: 'Penawaran Resmi PT',
        desc: 'Tim kami siapkan rekomendasi unit terbaik beserta surat penawaran resmi PT. Hilya Fatiyah Rachmat.',
      },
      {
        num: '03',
        title: 'Koordinasi PIC & Unit',
        desc: 'Koordinator khusus kami mengunci jadwal, data driver, plat nomor, serta teknis penjemputan tamu Anda.',
      },
      {
        num: '04',
        title: 'Pelaksanaan & Invoice',
        desc: 'Perjalanan berjalan lancar sesuai standar protokoler, ditutup dengan rekap layanan dan tagihan resmi.',
      },
    ];

    body = (
      <>
        <PageHero
          eyebrow="Layanan Perusahaan & Instansi"
          title="Mitra Transportasi Resmi untuk Perusahaan Anda"
          desc="Solusi armada Toyota Alphard & Hiace Premio dengan driver berstandar protokoler, koordinator khusus, dan invoice resmi PT. Hilya Fatiyah Rachmat."
          bgImage="/images/chauffeur-corporate.jpg"
          actions={
            <>
              <a
                href={corpWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn gold btn-shine"
              >
                <WhatsAppIcon size={15} />
                <span>Konsultasi Korporat via WhatsApp</span>
              </a>
              <Btn href="#penawaran-perusahaan" kind="outline">
                Ajukan Penawaran Resmi
              </Btn>
            </>
          }
        />

        {/* 01 / APA ITU LAYANAN PERUSAHAAN HIFARA */}
        <section className="section">
          <div className="wrap corp-intro-grid">
            <div className="corp-intro-copy">
              <span className="eyebrow">01 / Mengenal Layanan Korporat</span>
              <h2>Bukan Sekadar Sewa Mobil, Tapi Perpanjangan Citra Perusahaan Anda</h2>
              <p className="corp-lead">
                Saat menyambut direksi, mitra bisnis, investor, maupun tamu instansi di Medan,
                kualitas kendaraan dan sikap driver menjadi kesan pertama yang sangat menentukan.
              </p>
              <p>
                <strong>Layanan Perusahaan HIFARA</strong> hadir sebagai mitra mobilitas profesional
                di bawah badan usaha resmi <strong>PT. Hilya Fatiyah Rachmat</strong>. Kami menangani
                seluruh detail operasional kendaraan - mulai dari kesiapan unit Alphard dan Hiace
                Premio terbaru, jadwal penjemputan Kualanamu yang presisi, pengaturan banyak unit
                untuk event, hingga administrasi invoice resmi kantor Anda.
              </p>

              <div className="corp-trust-pills">
                <span>Badan Usaha PT Resmi</span>
                <span>Driver Berseragam &amp; Protokoler</span>
                <span>Unit Cadangan Siaga</span>
                <span>Dedicated PIC 24 Jam</span>
              </div>
            </div>

            <div className="corp-intro-visual card">
              <div className="corp-visual-frame">
                <img
                  src="/images/chauffeur-corporate.jpg"
                  alt="Driver resmi HIFARA menyambut tamu perusahaan"
                />
                <span className="glass-badge badge-gold">Standar Korporat Medan</span>
              </div>
              <div className="corp-stat-row">
                <div>
                  <strong>Alphard &amp; Hiace</strong>
                  <span>Armada VIP &amp; Rombongan</span>
                </div>
                <div>
                  <strong>100% Resmi</strong>
                  <span>Penawaran &amp; Invoice PT</span>
                </div>
                <div>
                  <strong>Sumut Wide</strong>
                  <span>Medan · KNO · Lintas Sumut</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / USP - KEUNGGULAN UTAMA UNTUK PERUSAHAAN */}
        <section className="section section-warm">
          <div className="wrap">
            <div className="section-center">
              <span className="eyebrow">02 / Keunggulan Utama (USP)</span>
              <h2>Mengapa Perusahaan Memilih HIFARA?</h2>
              <p>
                Enam keunggulan nyata yang membuat tim operasional, sekretaris direksi, dan panitia
                acara jauh lebih tenang saat bekerja sama dengan kami.
              </p>
            </div>

            <div className="corp-usp-grid">
              {corpUsps.map((usp) => (
                <article className="card corp-usp-card" key={usp.num}>
                  <div className="corp-usp-top">
                    <span className="corp-usp-icon" aria-hidden="true">
                      {usp.icon}
                    </span>
                    <span className="corp-usp-num">{usp.num}</span>
                  </div>
                  <h3>{usp.title}</h3>
                  <p>{usp.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / CAKUPAN LAYANAN PERUSAHAAN */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">03 / Cakupan Layanan</span>
                <h2>Solusi Lengkap untuk Setiap Agenda Bisnis</h2>
                <p>
                  Pilih layanan sesuai kebutuhan kantor Anda - dari kunjungan satu hari hingga kontrak berkala.
                </p>
              </div>
              <Btn href="/armada" kind="light">
                Lihat Pilihan Armada
              </Btn>
            </div>

            <div className="corp-scope-grid">
              {corpScopes.map((sc) => (
                <article className="card corp-scope-card" key={sc.title}>
                  <div className="corp-scope-media">
                    <img src={sc.img} alt={sc.title} loading="lazy" />
                    <span className="glass-badge badge-gold">{sc.tag}</span>
                  </div>
                  <div className="corp-scope-body">
                    <h3>{sc.title}</h3>
                    <p>{sc.desc}</p>
                    <ul className="check-list">
                      {sc.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / SEGMEN & ALUR KERJA SAMA */}
        <section className="section section-dark">
          <div className="wrap">
            <div className="section-center">
              <span className="eyebrow">04 / Alur Kerja Sama</span>
              <h2>Proses Kerja Sama yang Cepat &amp; Terstruktur</h2>
              <p>Dirancang agar mudah diikuti oleh tim GA, sekretaris direksi, maupun panitia event.</p>
            </div>

            <div className="corp-flow-grid">
              {corpFlow.map((st, idx, arr) => (
                <div className="step-flow-item" key={st.num}>
                  <div className="corp-flow-card">
                    <span className="corp-flow-num">{st.num}</span>
                    <h3>{st.title}</h3>
                    <p>{st.desc}</p>
                  </div>
                  {idx < arr.length - 1 && (
                    <div className="step-arrow-connector is-dark" aria-hidden="true">
                      <span className="step-arrow-node">
                        <svg className="arrow-right" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14" />
                          <path d="m13 6 6 6-6 6" />
                        </svg>
                        <svg className="arrow-down" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 5v14" />
                          <path d="m6 13 6 6 6-6" />
                        </svg>
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="corp-sectors">
              <span className="corp-sectors-label">Dipercaya di Berbagai Sektor:</span>
              <div className="corp-sectors-list">
                <span>Perbankan &amp; Keuangan</span>
                <span>BUMN &amp; Instansi Pemerintah</span>
                <span>Energi, Tambang &amp; Perkebunan</span>
                <span>Hotel Bintang 5 &amp; Hospitality</span>
                <span>Event Organizer &amp; MICE</span>
                <span>Perusahaan Multinasional</span>
              </div>
            </div>
          </div>
        </section>

        {/* 05 / PENAWARAN & KONTAK KORPORAT */}
        <section className="section section-warm" id="penawaran-perusahaan">
          <div className="wrap two">
            <div className="card corp-cta-panel">
              <span className="eyebrow">05 / Konsultasi Langsung</span>
              <h3>Butuh Penawaran Resmi Hari Ini?</h3>
              <p>
                Hubungi tim korporat PT. Hilya Fatiyah Rachmat melalui WhatsApp untuk respon cepat.
                Agar penawaran bisa langsung kami susun, cukup informasikan:
              </p>
              <ul className="check-list" style={{ marginBottom: 20 }}>
                <li>Nama perusahaan / instansi dan kontak PIC</li>
                <li>Tanggal kegiatan, durasi, serta rute perjalanan</li>
                <li>Perkiraan jumlah tamu dan pilihan unit (Alphard / Hiace Premio)</li>
                <li>Kebutuhan tambahan (dokumentasi foto/video/drone atau invoice resmi)</li>
              </ul>
              <div className="actions">
                <a
                  href={corpWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn gold btn-shine"
                >
                  <WhatsAppIcon size={15} />
                  <span>Chat Tim Korporat via WhatsApp</span>
                </a>
                <Btn href="/armada" kind="light">
                  Lihat Katalog Unit
                </Btn>
              </div>
            </div>

            <div className="card">
              <span className="eyebrow">Formulir Penawaran Portal</span>
              <h3>Kirim Permintaan Penawaran Perusahaan</h3>
              {a ? (
                <form className="form" action={customerAction}>
                  <Hidden name="mode" value="inquiry" />
                  <Hidden name="kind" value="perusahaan" />
                  <Input
                    name="message"
                    label="Detail Perusahaan, Nama PIC, Jadwal, Jumlah Unit (Alphard/Hiace) & Rute"
                    type="textarea"
                    required
                  />
                  <button className="btn gold btn-shine">Kirim Permintaan Penawaran</button>
                </form>
              ) : (
                <div>
                  <p>
                    Masuk ke akun Anda jika ingin seluruh riwayat penawaran, konfirmasi jadwal, dan
                    invoice perusahaan tersimpan otomatis di Portal Pelanggan.
                  </p>
                  <div className="actions">
                    <Btn href="/masuk?next=/perusahaan" kind="gold">
                      Masuk untuk Kirim via Portal
                    </Btn>
                    <Btn href="/daftar?next=/perusahaan" kind="light">
                      Daftar Akun Perusahaan
                    </Btn>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </>
    );
  } else if (p === 'kontak') {
    const a = await identity();
    const s = await settings();
    const cleanWa = resolveAdminWa(s?.phone);

    body = (
      <>
        <PageHero
          eyebrow="Layanan Pelanggan & Kontak"
          title="Hubungi Tim HIFARA"
          desc="Konsultasikan rencana perjalanan, penjemputan Bandara Kualanamu, atau kebutuhan armada rombongan Anda bersama tim kami."
        />
        <section className="section">
          <div className="wrap two">
            <div className="stack">
              <div className="card">
                <img
                  src="/images/chauffeur-corporate.jpg"
                  alt="Tim operasional dan armada HIFARA"
                  style={{ marginBottom: 18 }}
                />
                <span className="eyebrow">PT. Hilya Fatiyah Rachmat</span>
                <h3>Informasi Kontak Resmi</h3>
                <p>{s?.address || OFFICIAL_ADDRESS}</p>
                <p>Email: {s?.email || 'info@hifara.id'}</p>
                <p>Jam Layanan Operasional: Setiap Hari, 24 Jam (Dengan Reservasi)</p>
                <SocialLinks s={s} />
                <div className="actions" style={{ marginTop: 18 }}>
                  <a
                    href={`https://wa.me/${cleanWa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn gold btn-shine"
                  >
                    <WhatsAppIcon size={15} />
                    <span>Hubungi WhatsApp Resmi</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="card">
              <span className="eyebrow">Formulir Permintaan</span>
              <h3>Kirim Pesan ke Tim Admin</h3>
              {a ? (
                <form className="form" action={customerAction}>
                  <Hidden name="mode" value="inquiry" />
                  <Hidden name="kind" value="kontak" />
                  <Input
                    name="message"
                    label="Tulis pertanyaan atau rencana perjalanan Anda"
                    type="textarea"
                    required
                  />
                  <button className="btn gold">Kirim Permintaan</button>
                </form>
              ) : (
                <div>
                  <p>
                    Masuk ke akun Anda agar setiap pertanyaan dan balasan tim HIFARA tercatat rapi
                    di Portal Pelanggan, atau hubungi kami langsung lewat WhatsApp.
                  </p>
                  <div className="actions">
                    <Btn href="/masuk?next=/kontak" kind="gold">
                      Masuk untuk Mengirim Pesan
                    </Btn>
                    <Btn href="/daftar?next=/kontak" kind="light">
                      Daftar Akun Baru
                    </Btn>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="wrap" style={{ marginTop: 32 }}>
            <LocationMap
              lat={Number(s?.map_lat || OFFICIAL_MAP_LAT)}
              lng={Number(s?.map_lng || OFFICIAL_MAP_LNG)}
              address={s?.address || OFFICIAL_ADDRESS}
              phone={s?.phone || ''}
            />
          </div>
        </section>
      </>
    );
  } else if (p === 'galeri') {
    const dbGallery = (await list('content'))
      .filter((x) => {
        if (!x.published || !x.slug.startsWith('galeri-') || !x.image_url) return false;
        const slugLower = String(x.slug).toLowerCase();
        const imgLower = String(x.image_url).toLowerCase();
        return (
          !slugLower.includes('interior') &&
          !slugLower.includes('kabin') &&
          !imgLower.includes('interior')
        );
      })
      .map((x) => ({
        slug: String(x.slug),
        title: String(x.title),
        category: 'Dokumentasi HIFARA',
        body: String(x.body || ''),
        image_url: String(x.image_url),
      }));
    const combined = dbGallery.length ? dbGallery : showcaseGallery;

    body = (
      <>
        <PageHero
          eyebrow="Galeri Visual"
          title="Armada & Pengalaman Perjalanan"
          desc="Jelajahi tampilan nyata armada Toyota Alphard, Mercedes-Benz, Innova, serta Hiace Premio HIFARA dalam berbagai agenda perjalanan. Klik foto untuk tampilan layar penuh."
        />
        <section className="section">
          <div className="wrap">
            <GalleryGrid items={combined} />
          </div>
        </section>
      </>
    );
  } else if (p === 'tentang-kami') {
    const [dbContent, s, dbFleet] = await Promise.all([
      list('content'),
      settings(),
      list('fleet'),
    ]);
    const content = dbContent.find((x) => x.slug === 'tentang-kami');
    const itemsPartner = buildPartners(dbContent);
    const activeUnitsCount = Math.max(buildCatalogVehicles(dbFleet.filter((x) => x.active)).length, 4);
    const cleanWa = resolveAdminWa(s?.phone);
    const companyEmail = s?.email || 'info@hifara.id';
    const companyAddr =
      s?.address || OFFICIAL_ADDRESS;
    const consultWaHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
      'Halo Admin HIFARA! Saya ingin mengetahui profil layanan dan penawaran kerja sama transportasi dari PT. Hilya Fatiyah Rachmat.'
    )}`;

    body = (
      <>
        <PageHero
          eyebrow="Profil Perusahaan · PT. Hilya Fatiyah Rachmat"
          title={content?.published && content.title ? content.title : 'HIFARA - Mitra Transportasi VIP di Medan'}
          desc="Mitra sewa mobil mewah resmi yang menghadirkan Toyota Alphard, Hiace Premio, Innova & Mercedes-Benz lengkap dengan driver profesional."
          bgImage="/images/chauffeur-corporate.jpg"
          extraBottom
          actions={
            <>
              <Btn href="/armada" kind="gold btn-shine">
                Lihat Katalog Armada
              </Btn>
              <a href={consultWaHref} target="_blank" rel="noreferrer" className="btn wa-price-btn">
                <WhatsAppIcon size={15} />
                <span>Konsultasi via WhatsApp</span>
              </a>
              <Btn href="/perusahaan" kind="outline">
                Solusi Korporat
              </Btn>
            </>
          }
        />

        {/* Executive Highlights Strip */}
        <section className="about-kpi-wrap">
          <div className="wrap about-kpi-grid">
            <div className="card about-kpi-card">
              <small>Badan Hukum Resmi</small>
              <strong>PT. Hilya Fatiyah Rachmat</strong>
              <span>Terdaftar &amp; dikelola profesional</span>
            </div>
            <div className="card about-kpi-card">
              <small>Kurasi Armada VIP</small>
              <strong>{activeUnitsCount}+ Varian Utama</strong>
              <span>Alphard HEV &amp; Hiace Premio 2024–2026</span>
            </div>
            <div className="card about-kpi-card">
              <small>Standar Durasi Sewa</small>
              <strong>12 Jam / Hari</strong>
              <span>Chauffeur berseragam &amp; fleksibel</span>
            </div>
            <div className="card about-kpi-card">
              <small>Cakupan Operasional</small>
              <strong>Medan &amp; Sumut</strong>
              <span>KNO · Berastagi · Danau Toba</span>
            </div>
          </div>
        </section>

        {/* 01. Profil & Filosofi + Visual Collage */}
        <section className="section">
          <div className="wrap about-intro-grid">
            <div className="card about-story-card">
              <span className="eyebrow">01 / Profil &amp; Filosofi Perusahaan</span>
              <h2>Lebih dari Sekadar Sewa Mobil - Kami Menjaga Reputasi Perjalanan Anda</h2>
              <p className="pre about-story-body">
                {content?.published && content.body && !content.body.includes('Konten contoh')
                  ? content.body
                  : 'HIFARA (PT. Hilya Fatiyah Rachmat) hadir untuk membantu perjalanan Anda terasa lebih tenang, nyaman, dan tepat waktu.\n\nBaik untuk jemput tamu kantor di bandara, acara pernikahan, perjalanan dinas, maupun liburan keluarga, kami siapkan armada terbaik yang bersih dan terawat.\n\nDidukung driver yang sopan, hafal rute, serta tim admin yang cepat tanggap via WhatsApp, Anda tinggal duduk santai - urusan perjalanan biar kami yang tangani.'}
              </p>
              <div className="about-trust-chips">
                <span>✦ Legalitas PT Resmi</span>
                <span>✦ 100% Termasuk Driver</span>
                <span>✦ Kabin Bebas Asap Rokok</span>
                <span>✦ Layanan Admin 24/7</span>
              </div>
              <div className="actions" style={{ marginTop: 18 }}>
                <Btn href="/booking" kind="gold btn-shine">
                  Booking Unit Sekarang
                </Btn>
                <Btn href="/galeri" kind="light">
                  Lihat Galeri Armada
                </Btn>
              </div>
            </div>

            <div className="about-collage">
              <div className="about-collage-main card">
                <img
                  src="/images/chauffeur-corporate.jpg"
                  alt="Standar pelayanan driver profesional HIFARA"
                  loading="lazy"
                />
                <div className="about-collage-badge">
                  <strong>Pelayanan Ramah &amp; Profesional</strong>
                  <small>Driver berseragam formal &amp; tepat waktu</small>
                </div>
              </div>
              <div className="about-collage-sub-grid">
                <div className="about-collage-sub card">
                  <img
                    src="/images/mercedes-benz-sclass.jpg"
                    alt="Armada Mercedes-Benz Flagship HIFARA"
                    loading="lazy"
                  />
                </div>
                <div className="about-collage-sub card">
                  <img
                    src="/images/service-wisata-view.jpg"
                    alt="Armada Hiace Premio Wisata HIFARA"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02. Visi, Misi & Nilai Inti (Dark Obsidian Glass-Neumorphism) */}
        <section className="section section-dark">
          <div className="wrap">
            <div className="section-center">
              <span className="eyebrow">02 / Arah &amp; Prinsip Bisnis</span>
              <h2>Visi, Misi &amp; Nilai Inti HIFARA</h2>
              <p>Fondasi pelayanan PT. Hilya Fatiyah Rachmat dalam melayani klien personal maupun institusi.</p>
            </div>

            <div className="about-vm-grid">
              <div className="bento-tile bento-dark about-vm-card">
                <span className="eyebrow">Visi Perusahaan</span>
                <h3>Menjadi Standar Utama Mobilitas Eksekutif di Sumatera Utara</h3>
                <p style={{ marginBottom: 0 }}>
                  Menghadirkan layanan sewa mobil mewah lengkap dengan driver yang paling dipercaya
                  oleh perusahaan, perhotelan, tamu VIP, dan keluarga di Medan serta destinasi
                  unggulan Sumatera Utara.
                </p>
              </div>

              <div className="bento-tile bento-dark about-vm-card">
                <span className="eyebrow">Misi Perusahaan</span>
                <h3>Komitmen Nyata di Setiap Kilometer</h3>
                <ul className="about-mission-list">
                  <li>Menjaga kondisi seluruh armada Alphard &amp; Hiace Premio tetap prima melalui perawatan bengkel resmi dan sterilisasi rutin.</li>
                  <li>Membina driver profesional yang disiplin waktu, berpenampilan rapi, dan menguasai etika pelayanan tamu VIP.</li>
                  <li>Menyediakan proses konsultasi dan booking yang cepat, jelas, dan responsif melalui website &amp; WhatsApp admin.</li>
                  <li>Mendukung kebutuhan perjalanan perusahaan, acara spesial, dan pariwisata dengan layanan dokumentasi profesional.</li>
                </ul>
              </div>
            </div>

            <div className="about-values-grid">
              {[
                {
                  num: '01',
                  title: 'Ketepatan Waktu',
                  desc: 'Driver tiba lebih awal di titik jemput dengan pemantauan jadwal penerbangan secara aktif.',
                },
                {
                  num: '02',
                  title: 'Ramah & Beretika',
                  desc: 'Seragam formal rapi, tutur bahasa sopan, membantu bagasi, dan menjaga privasi percakapan selama perjalanan.',
                },
                {
                  num: '03',
                  title: 'Kabin Steril & Prima',
                  desc: 'Inspeksi teknis, pencucian menyeluruh, dan penyegaran kabin dilakukan sebelum setiap unit diberangkatkan.',
                },
                {
                  num: '04',
                  title: 'Legalitas & Transparansi',
                  desc: 'Beroperasi resmi di bawah PT. Hilya Fatiyah Rachmat dengan ketentuan sewa 12 jam/hari yang jelas dan rapi.',
                },
              ].map((v) => (
                <div className="bento-tile bento-dark about-value-card" key={v.num}>
                  <div className="glass-icon" aria-hidden="true">{v.num}</div>
                  <h3>{v.title}</h3>
                  <p style={{ marginBottom: 0 }}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03. Ekosistem Layanan Bisnis */}
        <section className="section section-warm">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">03 / Lini Layanan Kami</span>
                <h2>Solusi Transportasi Terintegrasi untuk Setiap Agenda</h2>
                <p>Dirancang khusus untuk kebutuhan bisnis, tamu kehormatan, acara keluarga, hingga wisata.</p>
              </div>
              <Btn href="/paket-rental" kind="light">
                Lihat Paket Layanan
              </Btn>
            </div>

            <div className="about-services-grid">
              {[
                {
                  badge: 'Perusahaan & Direksi',
                  title: 'Transportasi Perusahaan & Dinas',
                  desc: 'Layanan kendaraan direksi, kunjungan dinas, konferensi, hingga kontrak berkala perusahaan dengan dukungan administrasi resmi.',
                  href: '/perusahaan',
                  cta: 'Info Perusahaan',
                },
                {
                  badge: 'Bandara KNO',
                  title: 'Antar-Jemput Bandara Kualanamu',
                  desc: 'Penjemputan dan pengantaran Bandara Internasional Kualanamu menuju hotel atau kantor di Medan tanpa antre.',
                  href: '/booking',
                  cta: 'Booking Bandara',
                },
                {
                  badge: 'Pernikahan & Acara',
                  title: 'Mobil Pengantin Medan',
                  desc: 'Toyota Alphard & Mercedes-Benz bersih mengilap dengan driver berjas formal serta unit Hiace pendamping rombongan keluarga.',
                  href: '/armada',
                  cta: 'Pilih Mobil Pengantin',
                },
                {
                  badge: 'Wisata & Dokumentasi',
                  title: 'Wisata Sumut & Dokumentasi 4K',
                  desc: 'Perjalanan nyaman ke Berastagi, Danau Toba, dan Samosir-dapat dilengkapi fotografer, videografer, dan drone 4K.',
                  href: '/layanan-tambahan',
                  cta: 'Layanan Dokumentasi',
                },
              ].map((srv) => (
                <article className="card about-service-card" key={srv.title}>
                  <span className="ub-cat-pill">{srv.badge}</span>
                  <h3>{srv.title}</h3>
                  <p>{srv.desc}</p>
                  <Link href={srv.href} className="about-service-link">
                    {srv.cta} →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04. Standar Operasional Pra-Keberangkatan */}
        <section className="section">
          <div className="wrap">
            <div className="section-center">
              <span className="eyebrow">04 / Standar Kualitas &amp; SOP</span>
              <h2>4 Tahap Kesiapan Sebelum Unit Menjemput Anda</h2>
              <p>Prosedur operasional ketat memastikan setiap unit tiba dalam kondisi terbaik.</p>
            </div>

            <div className="steps-grid">
              {[
                {
                  num: '01',
                  title: 'Inspeksi Teknis Resmi',
                  desc: 'Pemeriksaan rem, ban, AC multi-zona, kelistrikan kabin, dan riwayat servis berkala bengkel resmi.',
                },
                {
                  num: '02',
                  title: 'Sterilisasi & Detailing',
                  desc: 'Pembersihan interior-eksterior menyeluruh, sterilisasi kabin, dan kelengkapan air mineral serta tisu.',
                },
                {
                  num: '03',
                  title: 'Briefing Driver',
                  desc: 'Konfirmasi jadwal perjalanan, titik penjemputan, jadwal penerbangan, dan permintaan khusus tamu Anda.',
                },
                {
                  num: '04',
                  title: 'Dukungan Tim Admin',
                  desc: 'Tim operasional Medan siaga membantu penyesuaian jadwal atau kebutuhan tambahan selama perjalanan.',
                },
              ].map((step) => (
                <div className="step-card" key={step.num}>
                  <div className="step-top-row">
                    <span className="step-badge">{step.num}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p style={{ marginBottom: 0 }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05. Profil Legalitas, Area Layanan & Peta Lokasi */}
        <section className="section section-warm">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">05 / Identitas &amp; Wilayah Layanan</span>
                <h2>Identitas Perusahaan &amp; Kantor Operasional Medan</h2>
                <p>Berbasis di Medan dan melayani rute strategis seluruh Sumatera Utara.</p>
              </div>
            </div>

            <div className="about-profile-split">
              <div className="card about-facts-card">
                <h3>Ringkasan Profil Bisnis</h3>
                <dl className="about-facts-list">
                  <div>
                    <dt>Nama Badan Usaha</dt>
                    <dd>PT. Hilya Fatiyah Rachmat</dd>
                  </div>
                  <div>
                    <dt>Nama Brand</dt>
                    <dd>HIFARA Rental Mobil VIP</dd>
                  </div>
                  <div>
                    <dt>Fokus Armada</dt>
                    <dd>Toyota Alphard &amp; Toyota Hiace Premio VIP</dd>
                  </div>
                  <div>
                    <dt>Standar Durasi</dt>
                    <dd>12 Jam / Hari (Termasuk Driver)</dd>
                  </div>
                  <div>
                    <dt>Basis Operasional</dt>
                    <dd>{companyAddr}</dd>
                  </div>
                  <div>
                    <dt>Email Resmi</dt>
                    <dd>{companyEmail}</dd>
                  </div>
                </dl>

                <div className="about-coverage-box">
                  <small>Jangkauan Area Layanan Utama</small>
                  <div className="tag-row">
                    {[
                      'Medan Kota',
                      'Bandara Kualanamu (KNO)',
                      'Binjai & Deli Serdang',
                      'Berastagi',
                      'Parapat & Danau Toba',
                      'Pulau Samosir',
                      'Pematangsiantar',
                      'Tebing Tinggi',
                      'Bandara Silangit',
                      'Bukit Lawang',
                    ].map((area) => (
                      <span className="tag-chip" key={area}>
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="about-map-col">
                <LocationMap
                  lat={Number(s?.map_lat || OFFICIAL_MAP_LAT)}
                  lng={Number(s?.map_lng || OFFICIAL_MAP_LNG)}
                  address={companyAddr}
                  phone={cleanWa}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 06. Mitra & CTA Kemitraan */}
        <section className="section partners-strip">
          <div className="wrap">
            <div className="partners-head">
              <span className="eyebrow" style={{ marginBottom: 4 }}>
                06 / Kepercayaan Mitra &amp; Klien
              </span>
              <p style={{ marginBottom: 0 }}>
                Dipercaya korporat, jaringan hotel, wedding organizer, dan penyelenggara event di Sumatera Utara
              </p>
            </div>
            <PartnerMarquee partners={itemsPartner} />
          </div>
        </section>

        <section className="section" style={{ paddingTop: 12 }}>
          <div className="wrap">
            <div className="cta-banner cta-concierge">
              <div className="cta-concierge-copy">
                <span className="cta-live-pill">
                  <span className="wa-status-pulse" /> PT. Hilya Fatiyah Rachmat · Medan
                </span>
                <h2>Siap Bermitra atau Memesan Armada HIFARA?</h2>
                <p>
                  Pilih unit Alphard atau Hiace Premio secara langsung, atau hubungi tim admin
                  kami untuk penawaran perusahaan, pernikahan, dan perjalanan wisata.
                </p>
              </div>
              <div className="cta-concierge-actions">
                <Btn href="/booking" kind="gold btn-shine">
                  Booking Unit →
                </Btn>
                <a href={consultWaHref} target="_blank" rel="noreferrer" className="btn outline">
                  <WhatsAppIcon size={15} />
                  <span>Chat WhatsApp Admin</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  } else if (p === 'faq') {
    const dbContent = await list('content');
    const faqItems = buildFaqs(dbContent);
    const content = dbContent.find((x) => x.slug === 'faq');
    const faqJsonLd = buildFaqJsonLd(faqItems);
    body = (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <PageHero
          eyebrow="Pusat Bantuan"
          title="Pertanyaan yang Sering Diajukan"
          desc="Temukan jawaban cepat mengenai proses reservasi, penjemputan Kualanamu, pembayaran DP, hingga layanan korporat HIFARA."
        />
        <section className="section">
          <div className="wrap">
            <FaqAccordion items={faqItems} />
            {content?.published && content.body && !content.body.includes('Bagaimana cara memesan?') && (
              <div className="card pre" style={{ maxWidth: 880, margin: '24px auto 0' }}>
                {content.body}
              </div>
            )}
          </div>
        </section>
      </>
    );
  } else if (['syarat-ketentuan', 'kebijakan-privasi', 'kebijakan-pembatalan'].includes(p)) {
    const slug = p as LegalSlug;
    const [content, s] = await Promise.all([one('content', 'slug', slug), settings()]);
    const doc = LEGAL_DOCS[slug];
    const cleanWa = resolveAdminWa(s?.phone);
    const companyEmail = s?.email || 'info@hifara.id';
    const companyAddr = s?.address || OFFICIAL_ADDRESS;

    const rawDbBody = String(content?.body || '').trim();
    const isCustomExtendedNote =
      Boolean(content?.published) &&
      rawDbBody.length > 0 &&
      !rawDbBody.includes('kebijakan resmi belum disetujui') &&
      !rawDbBody.includes('ketentuan resmi belum ditetapkan') &&
      !rawDbBody.startsWith('1. Seluruh armada HIFARA Medan') &&
      !rawDbBody.startsWith('1. Seluruh unit kendaraan HIFARA') &&
      !rawDbBody.startsWith('PT. Hilya Fatiyah Rachmat menjaga kerahasiaan') &&
      !rawDbBody.startsWith('Permintaan pembatalan dapat diajukan melalui Portal Pelanggan');

    const legalTabs: Array<{ slug: LegalSlug; label: string }> = [
      { slug: 'syarat-ketentuan', label: 'Syarat & Ketentuan' },
      { slug: 'kebijakan-privasi', label: 'Kebijakan Privasi' },
      { slug: 'kebijakan-pembatalan', label: 'Kebijakan Pembatalan' },
    ];

    body = (
      <>
        <PageHero
          eyebrow={doc.eyebrow}
          title={doc.title}
          desc={doc.subtitle}
          actions={
            <div className="legal-hero-meta">
              <span className="legal-meta-pill">{doc.updatedAt}</span>
              <span className="legal-meta-pill">Kode Dokumen: {doc.docCode}</span>
              <span className="legal-meta-pill">PT. Hilya Fatiyah Rachmat</span>
            </div>
          }
        />

        <section className="section">
          <div className="wrap">
            {/* Cross-navigation between the 3 legal pages */}
            <nav className="legal-doc-tabs" aria-label="Navigasi dokumen legal HIFARA">
              {legalTabs.map((t) => (
                <Link
                  key={t.slug}
                  href={`/${t.slug}`}
                  className={`legal-doc-tab ${t.slug === slug ? 'active' : ''}`}
                >
                  {t.label}
                </Link>
              ))}
            </nav>

            {/* Key Executive Highlights */}
            <div className="legal-highlights-grid">
              {doc.highlights.map((h) => (
                <div key={h.label} className="legal-highlight-card">
                  <small>{h.label}</small>
                  <strong>{h.value}</strong>
                  <p>{h.desc}</p>
                </div>
              ))}
            </div>

            {/* 2-Column Document Layout: Sticky TOC + Structured Sections */}
            <div className="legal-layout">
              <aside className="legal-sidebar">
                <div className="legal-toc-card">
                  <span className="legal-toc-label">Daftar Isi Dokumen</span>
                  <ol className="legal-toc-list">
                    {doc.sections.map((sec) => (
                      <li key={sec.id}>
                        <a href={`#${sec.id}`}>
                          <span className="legal-toc-num">{sec.num}</span>
                          <span>{sec.title}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="legal-help-card">
                  <span className="eyebrow">Butuh Klarifikasi?</span>
                  <h4>Hubungi Tim Resmi HIFARA</h4>
                  <p>
                    Jika ada pertanyaan seputar ketentuan layanan, kontrak korporat, atau pengajuan
                    pembatalan, admin kami siap membantu.
                  </p>
                  <div className="legal-help-info">
                    <small>{companyAddr}</small>
                    <small>Email: {companyEmail}</small>
                  </div>
                  <a
                    href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                      `Halo Admin HIFARA, saya ingin menanyakan detail mengenai ${doc.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn gold btn-shine btn-sm"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <WhatsAppIcon size={15} />
                    <span>Tanya Admin via WA</span>
                  </a>
                </div>
              </aside>

              <div className="legal-content-col">
                {doc.sections.map((sec) => (
                  <article key={sec.id} id={sec.id} className="legal-section-card">
                    <div className="legal-section-head">
                      <span className="legal-section-num">{sec.num}</span>
                      <h2>{sec.title}</h2>
                    </div>

                    {sec.paragraphs?.map((para, idx) => (
                      <p key={idx} className="legal-para">
                        {para}
                      </p>
                    ))}

                    {sec.callout && (
                      <div className="legal-callout">
                        <div className="legal-callout-title">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                          </svg>
                          <strong>{sec.callout.title}</strong>
                        </div>
                        <ol className="legal-callout-list">
                          {sec.callout.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {sec.table && (
                      <div className="legal-table-wrap">
                        <table className="legal-table">
                          <thead>
                            <tr>
                              {sec.table.headers.map((th) => (
                                <th key={th}>{th}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {sec.table.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx}>
                                    {cIdx === 0 ? <strong>{cell}</strong> : cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="legal-bullet-list">
                        {sec.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}

                {isCustomExtendedNote && (
                  <article className="legal-section-card is-admin-note">
                    <div className="legal-section-head">
                      <span className="legal-section-num">✦</span>
                      <h2>Catatan Tambahan Resmi Manajemen</h2>
                    </div>
                    <p className="legal-para pre" style={{ marginBottom: 0 }}>
                      {rawDbBody}
                    </p>
                  </article>
                )}
              </div>
            </div>
          </div>
        </section>
      </>
    );
  } else {
    notFound();
  }

  return <PublicLayout notice={val(q, 'pesan')}>{body}</PublicLayout>;
}
