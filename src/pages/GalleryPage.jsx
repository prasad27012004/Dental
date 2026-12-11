import React, { useState } from 'react';
import { Maximize2, X, CalendarCheck } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/clinicData';
import GlossyButton from '../components/GlossyButton';

export default function GalleryPage() {
  const categories = ['All', ...new Set(GALLERY_ITEMS.map((g) => g.category))];
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const items =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === activeCategory);

  return (
    <div className="page-shell">
      <section className="page-hero-banner">
        <div className="container">
          <div className="eyebrow" style={{ background: 'rgba(255,255,255,0.14)', borderColor: 'rgba(255,255,255,0.28)', color: '#F5A345' }}>
            Clinic Gallery
          </div>
          <h1>Inside Dondapati&apos;s Dental &amp; Implants</h1>
          <p>
            Tour our serene Vijayawada reception sanctuary, luxury dental suites, 3D CBCT digital diagnostics lab, and clinical leadership.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 38 }}>
            {categories.map((cat) => (
              <GlossyButton
                key={cat}
                variant={activeCategory === cat ? 'plum' : 'pearl'}
                size="sm"
                onClick={() => setActiveCategory(cat)}
              >
                <span>{cat}</span>
              </GlossyButton>
            ))}
          </div>

          <div className="grid-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="luxury-card"
                style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
                onClick={() => setLightboxItem(item)}
              >
                <div style={{ height: 250, position: 'relative', overflow: 'hidden' }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: 14,
                      right: 14,
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      background: 'rgba(37, 10, 38, 0.78)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Maximize2 size={16} />
                  </div>
                </div>
                <div style={{ padding: 22 }}>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--amber-700)', marginBottom: 6 }}>
                    {item.category}
                  </div>
                  <h3 style={{ fontSize: '1.35rem', color: 'var(--plum-950)', margin: '0 0 6px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-700)', margin: 0 }}>
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <GlossyButton to="/book-appointment" variant="amber" size="lg">
              <CalendarCheck size={18} />
              <span>Experience Our Vijayawada Clinic in Person</span>
            </GlossyButton>
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div className="modal-backdrop" onClick={() => setLightboxItem(null)}>
          <div className="modal-panel" style={{ maxWidth: 880 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ position: 'relative' }}>
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                style={{ width: '100%', maxHeight: '68vh', objectFit: 'cover' }}
              />
              <button
                type="button"
                aria-label="Close image preview"
                onClick={() => setLightboxItem(null)}
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  border: 'none',
                  background: 'rgba(255,255,255,0.92)',
                  color: 'var(--plum-950)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <X size={20} />
              </button>
            </div>
            <div style={{ padding: 26, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--amber-700)', textTransform: 'uppercase' }}>
                  {lightboxItem.category}
                </div>
                <h3 className="font-serif" style={{ fontSize: '1.7rem', color: 'var(--plum-950)', margin: '2px 0 4px' }}>
                  {lightboxItem.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--ink-700)', fontSize: '0.94rem' }}>
                  {lightboxItem.subtitle}
                </p>
              </div>
              <GlossyButton variant="plum" size="sm" onClick={() => setLightboxItem(null)}>
                <span>Close</span>
              </GlossyButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
