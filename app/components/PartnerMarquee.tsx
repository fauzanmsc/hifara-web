'use client';
import type { PartnerItem } from '../../lib/showcase';

export default function PartnerMarquee({ partners }: { partners: PartnerItem[] }) {
  const doubled = [...partners, ...partners];

  return (
    <div className="marquee-wrap" aria-label="Mitra bisnis HIFARA">
      <div className="marquee-track">
        {doubled.map((p, i) => (
          <div className="partner-pill" key={`${p.name}-${i}`}>
            {p.logo ? (
              <img src={p.logo} alt={p.name} className="partner-logo-img" />
            ) : (
              <span className="partner-monogram" aria-hidden="true">
                {p.monogram}
              </span>
            )}
            <div>
              <strong>{p.name}</strong>
              <small>{p.sector}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
