import React, { useState } from 'react';
import { Clock, CheckCircle2, CalendarCheck } from 'lucide-react';
import { SERVICES } from '../data/clinicData';
import GlossyButton from '../components/GlossyButton';

export default function ServicesPage() {
  const categories = ['All', ...new Set(SERVICES.map((s) => s.category))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div className="page-shell">
      <section className="page-hero-banner">
        <div className="container">
          <div className="eyebrow" style={{ background: 'rgba(255,255,255,0.14)', borderColor: 'rgba(255,255,255,0.28)', color: '#F5A345' }}>
            Multispecialty Treatments
          </div>
          <h1>Comprehensive Dental Services in Vijayawada</h1>
          <p>
            From 3D-guided dental implants and Digital Smile Design to single-visit root canals, clear aligners, laser dentistry, and pediatric care.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          {/* Category Filter Glossy Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 38 }}>
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <GlossyButton
                  key={cat}
                  variant={isSelected ? 'plum' : 'pearl'}
                  size="sm"
                  onClick={() => setActiveCategory(cat)}
                >
                  <span>{cat}</span>
                </GlossyButton>
              );
            })}
          </div>

          <div className="grid-2" style={{ gap: 28 }}>
            {filtered.map((srv) => (
              <article key={srv.id} className="luxury-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: 240, position: 'relative', overflow: 'hidden' }}>
                  <img
                    src={srv.image}
                    alt={srv.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 14,
                      left: 16,
                      right: 16,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                      flexWrap: 'wrap'
                    }}
                  >
                    <span
                      style={{
                        background: 'rgba(37, 10, 38, 0.86)',
                        backdropFilter: 'blur(8px)',
                        color: '#fff',
                        padding: '6px 14px',
                        borderRadius: 999,
                        fontSize: '0.78rem',
                        fontWeight: 600
                      }}
                    >
                      {srv.category}
                    </span>
                    <span
                      style={{
                        background: 'rgba(255, 255, 255, 0.94)',
                        color: 'var(--plum-950)',
                        padding: '6px 12px',
                        borderRadius: 999,
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6
                      }}
                    >
                      <Clock size={13} color="#D97719" />
                      {srv.duration}
                    </span>
                  </div>
                </div>

                <div style={{ padding: 28, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h2 style={{ fontSize: '1.65rem', color: 'var(--plum-950)', margin: '0 0 10px' }}>
                    {srv.title}
                  </h2>
                  <p style={{ color: 'var(--ink-700)', fontSize: '0.96rem', margin: '0 0 18px' }}>
                    {srv.shortDesc}
                  </p>

                  <div
                    style={{
                      background: 'var(--bg-ivory)',
                      borderRadius: 16,
                      padding: 16,
                      border: '1px solid var(--border-soft)',
                      marginBottom: 22,
                      flex: 1
                    }}
                  >
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--plum-800)', marginBottom: 10 }}>
                      Key Clinical Highlights
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {srv.highlights.map((hl) => (
                        <div key={hl} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.9rem', color: 'var(--ink-900)' }}>
                          <CheckCircle2 size={16} color="#138052" style={{ flexShrink: 0, marginTop: 3 }} />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                    <GlossyButton
                      to={`/book-appointment?service=${encodeURIComponent(srv.title)}`}
                      variant="amber"
                      size="sm"
                    >
                      <CalendarCheck size={15} />
                      <span>Book Consultation</span>
                    </GlossyButton>
                    <GlossyButton to="/contact" variant="pearl" size="sm">
                      <span>Ask a Specialist</span>
                    </GlossyButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
