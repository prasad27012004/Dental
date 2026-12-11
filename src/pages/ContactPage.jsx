import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, CalendarCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import GlossyButton from '../components/GlossyButton';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="page-shell">
      <section className="page-hero-banner">
        <div className="container">
          <div className="eyebrow" style={{ background: 'rgba(255,255,255,0.14)', borderColor: 'rgba(255,255,255,0.28)', color: '#F5A345' }}>
            Contact &amp; Directions
          </div>
          <h1>Visit Dondapati Dental in Vijayawada</h1>
          <p>
            Conveniently located near Benz Circle on MG Road with dedicated patient parking, lift access, and priority emergency dental support.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="grid-2" style={{ gap: 38, alignItems: 'start' }}>
            {/* Clinic Details & Map */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div className="luxury-card" style={{ padding: 28 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                  <img
                    src="/images/logo.jpg"
                    alt="Dondapati Dental Logo"
                    style={{ width: 58, height: 58, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--amber-500)' }}
                  />
                  <div>
                    <h2 style={{ fontSize: '1.65rem', color: 'var(--plum-950)', margin: 0 }}>
                      {CLINIC_INFO.fullName}
                    </h2>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--amber-700)' }}>
                      Vijayawada Flagship Centre
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <MapPin size={20} color="#721E73" style={{ flexShrink: 0, marginTop: 3 }} />
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--plum-950)' }}>Clinic Address</div>
                      <div style={{ color: 'var(--ink-700)', fontSize: '0.94rem' }}>{CLINIC_INFO.address}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <Phone size={20} color="#721E73" style={{ flexShrink: 0, marginTop: 3 }} />
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--plum-950)' }}>Phone &amp; Reception Desk</div>
                      <div style={{ color: 'var(--ink-700)', fontSize: '0.94rem' }}>
                        {CLINIC_INFO.phone} &bull; {CLINIC_INFO.mobile}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <Mail size={20} color="#721E73" style={{ flexShrink: 0, marginTop: 3 }} />
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--plum-950)' }}>Email</div>
                      <div style={{ color: 'var(--ink-700)', fontSize: '0.94rem' }}>{CLINIC_INFO.email}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <Clock size={20} color="#721E73" style={{ flexShrink: 0, marginTop: 3 }} />
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--plum-950)' }}>Clinic Hours</div>
                      {CLINIC_INFO.hours.map((h) => (
                        <div key={h.days} style={{ color: 'var(--ink-700)', fontSize: '0.94rem' }}>
                          <strong>{h.days}:</strong> {h.time}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
                  <GlossyButton href={`tel:${CLINIC_INFO.mobile.replace(/\s+/g, '')}`} variant="emerald" size="sm">
                    <Phone size={15} />
                    <span>Call Reception</span>
                  </GlossyButton>
                  <GlossyButton to="/book-appointment" variant="amber" size="sm">
                    <CalendarCheck size={15} />
                    <span>Book Slot Online</span>
                  </GlossyButton>
                </div>
              </div>

              {/* Vijayawada Map Embed */}
              <div className="luxury-card" style={{ overflow: 'hidden', borderRadius: 24 }}>
                <iframe
                  title="Dondapati Dental Vijayawada Map"
                  src="https://www.google.com/maps?q=Benz+Circle+MG+Road+Vijayawada+Andhra+Pradesh&output=embed"
                  width="100%"
                  height="280"
                  style={{ border: 0, display: 'block' }}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="luxury-card" style={{ padding: 34 }}>
              <div className="eyebrow eyebrow--amber">Quick Inquiry</div>
              <h2 className="section-title" style={{ fontSize: '2.1rem' }}>
                Send Us a Message
              </h2>
              <p style={{ color: 'var(--ink-700)', margin: '0 0 24px', fontSize: '0.95rem' }}>
                Have a question about dental implant costs, aligner duration, or emergency tooth pain? Our Vijayawada care coordinator will respond promptly.
              </p>

              {sent ? (
                <div
                  style={{
                    background: 'var(--emerald-100)',
                    border: '1px solid rgba(19, 128, 82, 0.25)',
                    borderRadius: 18,
                    padding: 26,
                    textAlign: 'center'
                  }}
                >
                  <CheckCircle2 size={42} color="#138052" style={{ margin: '0 auto 12px' }} />
                  <h3 className="font-serif" style={{ fontSize: '1.7rem', color: 'var(--emerald-700)', margin: '0 0 8px' }}>
                    Message Received
                  </h3>
                  <p style={{ color: 'var(--ink-700)', margin: '0 0 20px' }}>
                    Thank you, <strong>{formData.name}</strong>. Our Vijayawada clinic team will contact you shortly on <strong>{formData.phone}</strong>.
                  </p>
                  <GlossyButton variant="plum" size="sm" onClick={() => { setSent(false); setFormData({ name: '', phone: '', email: '', message: '' }); }}>
                    <span>Send Another Inquiry</span>
                  </GlossyButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <div>
                    <label className="field-label" htmlFor="c-name">Full Name *</label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      className="field-input"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="grid-2" style={{ gap: 16 }}>
                    <div>
                      <label className="field-label" htmlFor="c-phone">Phone Number *</label>
                      <input
                        id="c-phone"
                        type="tel"
                        required
                        className="field-input"
                        placeholder="+91 98480 00000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="c-email">Email Address</label>
                      <input
                        id="c-email"
                        type="email"
                        className="field-input"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="field-label" htmlFor="c-msg">Your Question or Concern *</label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      required
                      className="field-textarea"
                      placeholder="Tell us how our dental specialists can help..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                  <div>
                    <GlossyButton type="submit" variant="plum" size="lg" style={{ width: '100%' }}>
                      <Send size={17} />
                      <span>Send Inquiry</span>
                    </GlossyButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
