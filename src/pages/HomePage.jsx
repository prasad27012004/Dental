import React from 'react';
import {
  CalendarCheck,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Award,
  CheckCircle2,
  Star,
  MapPin
} from 'lucide-react';
import { CLINIC_INFO, SERVICES, TESTIMONIALS } from '../data/clinicData';
import GlossyButton from '../components/GlossyButton';

export default function HomePage() {
  const featuredServices = SERVICES.slice(0, 6);

  return (
    <div className="page-shell">
      {/* HERO SECTION */}
      <section
        style={{
          position: 'relative',
          background:
            'radial-gradient(circle at 12% 20%, rgba(234, 141, 44, 0.14), transparent 44%), radial-gradient(circle at 86% 78%, rgba(114, 30, 115, 0.10), transparent 46%), linear-gradient(180deg, #FDFBF7 0%, #F4EDE3 100%)',
          padding: '64px 0 80px',
          borderBottom: '1px solid var(--border-soft)'
        }}
      >
        <div className="container">
          <div
            className="grid-2"
            style={{ alignItems: 'center', gap: 48 }}
          >
            <div>
              <div className="eyebrow eyebrow--amber">
                <MapPin size={14} />
                <span>Vijayawada&apos;s Premier Dental &amp; Implant Centre</span>
              </div>
              <h1
                style={{
                  fontSize: 'clamp(2.5rem, 4.7vw, 4rem)',
                  fontWeight: 700,
                  color: 'var(--plum-950)',
                  margin: '0 0 18px'
                }}
              >
                Timeless Smiles,{' '}
                <span style={{ color: 'var(--plum-700)', fontStyle: 'italic' }}>
                  Crafted with Precision
                </span>
              </h1>
              <p
                style={{
                  fontSize: '1.08rem',
                  color: 'var(--ink-700)',
                  margin: '0 0 28px',
                  maxWidth: 540
                }}
              >
                Welcome to <strong>Dondapati&apos;s Dental &amp; Implants</strong> in Vijayawada. Experience international-standard 3D guided dental implants, single-visit painless root canals, clear aligners, and digital smile design in a serene, patient-first sanctuary.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 32 }}>
                <GlossyButton to="/book-appointment" variant="amber" size="lg">
                  <CalendarCheck size={18} />
                  <span>Book Appointment</span>
                </GlossyButton>
                <GlossyButton to="/services" variant="plum" size="lg">
                  <span>Explore Treatments</span>
                  <ArrowRight size={18} />
                </GlossyButton>
                <GlossyButton to="/contact" variant="pearl" size="lg">
                  <span>Visit Vijayawada Clinic</span>
                </GlossyButton>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 20,
                  paddingTop: 18,
                  borderTop: '1px solid var(--border-soft)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem', fontWeight: 600, color: 'var(--emerald-700)' }}>
                  <ShieldCheck size={18} />
                  <span>3D CBCT &amp; CAD/CAM Lab</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem', fontWeight: 600, color: 'var(--plum-800)' }}>
                  <Award size={18} />
                  <span>Senior MDS Specialists</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem', fontWeight: 600, color: 'var(--amber-700)' }}>
                  <Sparkles size={18} />
                  <span>Painless Laser Protocols</span>
                </div>
              </div>
            </div>

            {/* Hero Classic Architectural Frame */}
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  borderRadius: 28,
                  overflow: 'hidden',
                  border: '6px solid #FFFFFF',
                  boxShadow: 'var(--shadow-luxury)'
                }}
              >
                <img
                  src="/images/hero-clinic.jpg"
                  alt="Dondapati Dental Luxury Operatory Suite in Vijayawada"
                  style={{ width: '100%', height: 460, objectFit: 'cover' }}
                />
              </div>

              {/* Floating Classic Seal Badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: -22,
                  left: 24,
                  background: 'rgba(255, 255, 255, 0.96)',
                  backdropFilter: 'blur(12px)',
                  borderRadius: 20,
                  padding: '12px 18px',
                  boxShadow: '0 18px 40px rgba(45, 16, 46, 0.18)',
                  border: '1px solid rgba(217, 119, 25, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12
                }}
              >
                <img
                  src="/images/logo.jpg"
                  alt="Dondapati Seal"
                  style={{ width: 46, height: 46, borderRadius: '50%', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--plum-950)' }}>
                    Dondapati&apos;s Dental &amp; Implants
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--emerald-700)', fontWeight: 600 }}>
                    Trusted by 12,500+ Vijayawada Patients
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{ background: 'linear-gradient(90deg, #3A103B, #551656, #3A103B)', color: '#fff', padding: '34px 0' }}>
        <div className="container">
          <div className="grid-4">
            {CLINIC_INFO.stats.map((item) => (
              <div key={item.label} style={{ textAlign: 'center', padding: '8px 12px' }}>
                <div className="font-serif" style={{ fontSize: '2.35rem', fontWeight: 700, color: '#F5A345', lineHeight: 1.05 }}>
                  {item.value}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.85)', marginTop: 6 }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE SERVICES PREVIEW */}
      <section className="section-pad">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20, marginBottom: 42 }}>
            <div>
              <div className="eyebrow">Comprehensive Dental Specialties</div>
              <h2 className="section-title">Advanced Treatments Under One Roof</h2>
              <p className="section-lead">
                Modeled on international multispecialty standards—from 3D-guided implants and CAD/CAM zirconia crowns to painless laser and cosmetic care.
              </p>
            </div>
            <GlossyButton to="/services" variant="plum">
              <span>View All 10 Specialties</span>
              <ArrowRight size={16} />
            </GlossyButton>
          </div>

          <div className="grid-3">
            {featuredServices.map((srv) => (
              <article key={srv.id} className="luxury-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: 210, overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={srv.image}
                    alt={srv.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: 14,
                      left: 14,
                      background: 'rgba(37, 10, 38, 0.84)',
                      backdropFilter: 'blur(8px)',
                      color: '#fff',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      padding: '5px 12px',
                      borderRadius: 999
                    }}
                  >
                    {srv.category}
                  </span>
                </div>
                <div style={{ padding: 24, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3 style={{ fontSize: '1.45rem', color: 'var(--plum-950)', margin: '0 0 10px' }}>
                    {srv.title}
                  </h3>
                  <p style={{ fontSize: '0.93rem', color: 'var(--ink-700)', margin: '0 0 18px', flex: 1 }}>
                    {srv.shortDesc}
                  </p>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <GlossyButton
                      to={`/book-appointment?service=${encodeURIComponent(srv.title)}`}
                      variant="amber"
                      size="sm"
                    >
                      <span>Book Visit</span>
                    </GlossyButton>
                    <GlossyButton to="/services" variant="pearl" size="sm">
                      <span>Details</span>
                    </GlossyButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CLINICAL HERITAGE & DOCTORS FEATURE */}
      <section className="section-pad" style={{ background: 'var(--bg-champagne)', borderTop: '1px solid var(--border-soft)', borderBottom: '1px solid var(--border-soft)' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 48 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
              <div className="luxury-card" style={{ borderRadius: 22 }}>
                <img
                  src="/images/doctor-team.jpg"
                  alt="Dondapati Dental Specialists"
                  style={{ width: '100%', height: 320, objectFit: 'cover' }}
                />
              </div>
              <div className="luxury-card" style={{ borderRadius: 22, marginTop: 28 }}>
                <img
                  src="/images/consultation.jpg"
                  alt="Digital Dental Consultation"
                  style={{ width: '100%', height: 320, objectFit: 'cover' }}
                />
              </div>
            </div>

            <div>
              <div className="eyebrow eyebrow--amber">About Dondapati Dental</div>
              <h2 className="section-title">Calm Hospitality Meets Digital Precision</h2>
              <p style={{ fontSize: '1rem', color: 'var(--ink-700)', margin: '0 0 22px' }}>
                Located centrally near Benz Circle on MG Road, Vijayawada, Dondapati&apos;s Dental &amp; Implants unites senior MDS specialists across Implantology, Endodontics, Orthodontics, and Esthetic Dentistry—eliminating guesswork and multi-clinic referrals.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
                {[
                  'In-house 3D CBCT Radiology & CAD/CAM Ceramic Lab',
                  '7-Step European Class-B Autoclave Sterilization',
                  'Transparent Treatment Plans with Digital Smile Previews',
                  'Dedicated Evening & Sunday Priority Slots for Families'
                ].map((point) => (
                  <div key={point} style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600, color: 'var(--plum-950)', fontSize: '0.95rem' }}>
                    <CheckCircle2 size={19} color="#138052" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                <GlossyButton to="/about" variant="plum">
                  <span>Meet Our Doctors</span>
                  <ArrowRight size={16} />
                </GlossyButton>
                <GlossyButton to="/gallery" variant="pearl">
                  <span>Tour Our Clinic</span>
                </GlossyButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PATIENT TESTIMONIALS */}
      <section className="section-pad">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 660, margin: '0 auto 44px' }}>
            <div className="eyebrow">Patient Stories</div>
            <h2 className="section-title">Trusted Across Vijayawada</h2>
            <p className="section-lead" style={{ margin: '0 auto' }}>
              Warm, lasting relationships built on gentle care, spotless hygiene, and predictable long-term results.
            </p>
          </div>

          <div className="grid-3">
            {TESTIMONIALS.map((item) => (
              <div key={item.name} className="luxury-card" style={{ padding: 28 }}>
                <div style={{ display: 'flex', gap: 4, marginBottom: 14 }}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={16} fill="#EA8D2C" color="#EA8D2C" />
                  ))}
                </div>
                <p style={{ fontSize: '0.96rem', color: 'var(--ink-700)', fontStyle: 'italic', margin: '0 0 20px' }}>
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div style={{ borderTop: '1px solid var(--border-soft)', paddingTop: 14 }}>
                  <div style={{ fontWeight: 700, color: 'var(--plum-950)' }}>{item.name}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--amber-700)', fontWeight: 600 }}>
                    {item.treatment} &bull; {item.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CALL TO ACTION */}
      <section style={{ padding: '0 0 76px' }}>
        <div className="container">
          <div
            style={{
              borderRadius: 28,
              padding: '52px 40px',
              background:
                'radial-gradient(circle at 85% 20%, rgba(245, 163, 69, 0.28), transparent 42%), linear-gradient(135deg, #2B092C 0%, #551656 60%, #711D72 100%)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 28,
              boxShadow: 'var(--shadow-luxury)'
            }}
          >
            <div style={{ maxWidth: 620 }}>
              <div className="eyebrow" style={{ background: 'rgba(255,255,255,0.14)', borderColor: 'rgba(255,255,255,0.28)', color: '#F5A345' }}>
                Priority Consultation in Vijayawada
              </div>
              <h2 className="font-serif" style={{ fontSize: 'clamp(2rem, 3.3vw, 2.8rem)', margin: '0 0 10px', color: '#fff' }}>
                Ready for a Healthier, Radiant Smile?
              </h2>
              <p style={{ margin: 0, color: 'rgba(255,255,255,0.85)', fontSize: '1.02rem' }}>
                Reserve your personalized dental consultation or 3D implant evaluation at Dondapati&apos;s Dental &amp; Implants today.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <GlossyButton to="/book-appointment" variant="amber" size="lg">
                <CalendarCheck size={18} />
                <span>Book Appointment</span>
              </GlossyButton>
              <GlossyButton to="/blog" variant="glass" size="lg">
                <span>Read Dental Guides</span>
              </GlossyButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
