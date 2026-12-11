import React from 'react';
import { ShieldCheck, Cpu, HeartHandshake, Award, CalendarCheck, ArrowRight } from 'lucide-react';
import { DOCTORS, CLINIC_INFO } from '../data/clinicData';
import GlossyButton from '../components/GlossyButton';

const PILLARS = [
  {
    icon: Cpu,
    title: '3D Digital Precision',
    desc: 'In-house CBCT imaging, digital intraoral scanners, and CAD/CAM ceramic workflows eliminate guesswork.'
  },
  {
    icon: ShieldCheck,
    title: '7-Step Class-B Sterilization',
    desc: 'Every instrument undergoes ultrasonic cleaning, vacuum autoclave sterilization, and sterile pouch sealing.'
  },
  {
    icon: HeartHandshake,
    title: 'Gentle, Transparent Care',
    desc: 'Clear itemized treatment plans, buffered local anesthesia, and unhurried consultations.'
  },
  {
    icon: Award,
    title: 'Multispecialty MDS Team',
    desc: 'Dedicated Implantologists, Endodontists, Orthodontists, and Pediatric specialists collaborating together.'
  }
];

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className="page-hero-banner">
        <div className="container">
          <div className="eyebrow" style={{ background: 'rgba(255,255,255,0.14)', borderColor: 'rgba(255,255,255,0.28)', color: '#F5A345' }}>
            About Us &bull; Vijayawada
          </div>
          <h1>A Legacy of Trust, Compassion &amp; Clinical Artistry</h1>
          <p>
            Dondapati&apos;s Dental &amp; Implants was established in Vijayawada with one singular promise: to bring world-class implantology, painless endodontics, and cosmetic dentistry together in a serene, welcoming environment.
          </p>
        </div>
      </section>

      {/* Clinic Story */}
      <section className="section-pad">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 44 }}>
            <div className="luxury-card" style={{ borderRadius: 26 }}>
              <img
                src="/images/gallery-lounge.jpg"
                alt="Dondapati Dental Vijayawada Reception Lounge"
                style={{ width: '100%', height: 420, objectFit: 'cover' }}
              />
            </div>

            <div>
              <div className="eyebrow">Our Philosophy</div>
              <h2 className="section-title">Designed Around Patient Calm &amp; Lasting Results</h2>
              <p style={{ color: 'var(--ink-700)', margin: '0 0 16px' }}>
                For over 18 years, families across Benz Circle, Patamata, Governorpet, and surrounding Krishna &amp; Guntur districts have trusted <strong>{CLINIC_INFO.fullName}</strong> for honest clinical advice and gentle hands.
              </p>
              <p style={{ color: 'var(--ink-700)', margin: '0 0 26px' }}>
                We believe dental care should never feel rushed or intimidating. From our sunlit travertine reception lounge to sound-insulated operatories equipped with digital radiology, every detail is crafted to put you at ease while delivering durable, lifelike dentistry.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                <GlossyButton to="/services" variant="plum">
                  <span>Explore Our Services</span>
                  <ArrowRight size={16} />
                </GlossyButton>
                <GlossyButton to="/book-appointment" variant="amber">
                  <CalendarCheck size={16} />
                  <span>Schedule Consultation</span>
                </GlossyButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="section-pad" style={{ background: 'var(--bg-champagne)', borderTop: '1px solid var(--border-soft)', borderBottom: '1px solid var(--border-soft)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 40px' }}>
            <div className="eyebrow eyebrow--amber">Clinical Standards</div>
            <h2 className="section-title">Why Choose Dondapati Dental</h2>
          </div>

          <div className="grid-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="luxury-card" style={{ padding: 26 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      background: 'linear-gradient(135deg, var(--plum-800), var(--plum-700))',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 16
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--plum-950)', margin: '0 0 8px' }}>
                    {pillar.title}
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--ink-700)', margin: 0 }}>
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Specialist Doctors */}
      <section className="section-pad">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 44, marginBottom: 42 }}>
            <div>
              <div className="eyebrow">Meet Our Specialists</div>
              <h2 className="section-title">Experienced MDS Doctors Dedicated to Your Smile</h2>
              <p className="section-lead">
                Every complex implant, root canal, and smile design case benefits from collaborative review by our in-house specialist faculty.
              </p>
            </div>
            <div className="luxury-card" style={{ borderRadius: 24 }}>
              <img
                src="/images/doctor-team.jpg"
                alt="Senior Dental Specialists at Dondapati Dental Vijayawada"
                style={{ width: '100%', height: 280, objectFit: 'cover' }}
              />
            </div>
          </div>

          <div className="grid-3">
            {DOCTORS.map((doc) => (
              <div key={doc.name} className="luxury-card" style={{ padding: 28 }}>
                <div
                  style={{
                    display: 'inline-block',
                    padding: '5px 12px',
                    borderRadius: 999,
                    background: 'var(--emerald-100)',
                    color: 'var(--emerald-700)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    marginBottom: 14
                  }}
                >
                  {doc.experience}
                </div>
                <h3 style={{ fontSize: '1.45rem', color: 'var(--plum-950)', margin: '0 0 6px' }}>
                  {doc.name}
                </h3>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--amber-700)', marginBottom: 12 }}>
                  {doc.role}
                </div>
                <p style={{ fontSize: '0.93rem', color: 'var(--ink-700)', margin: '0 0 20px' }}>
                  {doc.bio}
                </p>
                <GlossyButton
                  to={`/book-appointment?doctor=${encodeURIComponent(doc.name)}`}
                  variant="pearl"
                  size="sm"
                >
                  <span>Consult {doc.name.split(' ').slice(0, 2).join(' ')}</span>
                </GlossyButton>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
