import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarCheck, Clock, ShieldCheck, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { SERVICES, DOCTORS, CLINIC_INFO } from '../data/clinicData';
import GlossyButton from '../components/GlossyButton';

const TIME_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '04:00 PM',
  '05:30 PM',
  '06:30 PM',
  '07:30 PM'
];

export default function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || SERVICES[0].title;
  const initialDoctor = searchParams.get('doctor') || 'Any Available MDS Specialist';

  const [booking, setBooking] = useState({
    patientName: '',
    phone: '',
    email: '',
    service: initialService,
    doctor: initialDoctor,
    date: new Date().toISOString().split('T')[0],
    timeSlot: '10:30 AM',
    notes: ''
  });

  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const srv = searchParams.get('service');
    const doc = searchParams.get('doctor');
    if (srv || doc) {
      setBooking((prev) => ({
        ...prev,
        service: srv || prev.service,
        doctor: doc || prev.doctor
      }));
    }
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <div className="page-shell">
      <section className="page-hero-banner">
        <div className="container">
          <div className="eyebrow" style={{ background: 'rgba(255,255,255,0.14)', borderColor: 'rgba(255,255,255,0.28)', color: '#F5A345' }}>
            Book Appointment &bull; Vijayawada
          </div>
          <h1>Reserve Your Dental Consultation</h1>
          <p>
            Select your preferred treatment, specialist, date, and convenient time slot at Dondapati&apos;s Dental &amp; Implants, MG Road, Vijayawada.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="grid-2" style={{ gap: 40, alignItems: 'start' }}>
            {/* Booking Form Card */}
            <div className="luxury-card" style={{ padding: 34 }}>
              {confirmed ? (
                <div style={{ textAlign: 'center', padding: '16px 8px' }}>
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: '50%',
                      background: 'var(--emerald-100)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 16px'
                    }}
                  >
                    <CheckCircle2 size={38} color="#138052" />
                  </div>
                  <div className="eyebrow eyebrow--amber">Appointment Request Confirmed</div>
                  <h2 className="font-serif" style={{ fontSize: '2.1rem', color: 'var(--plum-950)', margin: '0 0 10px' }}>
                    We Look Forward to Welcoming You
                  </h2>
                  <p style={{ color: 'var(--ink-700)', margin: '0 0 24px' }}>
                    Thank you, <strong>{booking.patientName}</strong>. Your consultation request has been registered with our Vijayawada desk.
                  </p>

                  <div
                    style={{
                      background: 'var(--bg-ivory)',
                      border: '1px solid var(--border-soft)',
                      borderRadius: 18,
                      padding: 20,
                      textAlign: 'left',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                      marginBottom: 26,
                      fontSize: '0.94rem'
                    }}
                  >
                    <div><strong>Treatment:</strong> {booking.service}</div>
                    <div><strong>Specialist:</strong> {booking.doctor}</div>
                    <div><strong>Date &amp; Slot:</strong> {booking.date} at {booking.timeSlot}</div>
                    <div><strong>Contact Phone:</strong> {booking.phone}</div>
                    <div><strong>Clinic Location:</strong> {CLINIC_INFO.address}</div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12 }}>
                    <GlossyButton variant="plum" onClick={() => setConfirmed(false)}>
                      <span>Modify or Book Another Visit</span>
                    </GlossyButton>
                    <GlossyButton to="/" variant="pearl">
                      <span>Return to Home</span>
                    </GlossyButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <div>
                    <h2 className="font-serif" style={{ fontSize: '2rem', color: 'var(--plum-950)', margin: '0 0 6px' }}>
                      Patient Appointment Details
                    </h2>
                    <p style={{ margin: 0, color: 'var(--ink-700)', fontSize: '0.92rem' }}>
                      Zero booking fee &bull; Confirmation call within 15 minutes during clinic hours.
                    </p>
                  </div>

                  <div className="grid-2" style={{ gap: 16 }}>
                    <div>
                      <label className="field-label" htmlFor="b-name">Patient Full Name *</label>
                      <input
                        id="b-name"
                        type="text"
                        required
                        className="field-input"
                        placeholder="e.g., Ramesh Babu"
                        value={booking.patientName}
                        onChange={(e) => setBooking({ ...booking, patientName: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="b-phone">Mobile Number *</label>
                      <input
                        id="b-phone"
                        type="tel"
                        required
                        className="field-input"
                        placeholder="+91 98480 00000"
                        value={booking.phone}
                        onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="field-label" htmlFor="b-email">Email Address (Optional)</label>
                    <input
                      id="b-email"
                      type="email"
                      className="field-input"
                      placeholder="patient@example.com"
                      value={booking.email}
                      onChange={(e) => setBooking({ ...booking, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="field-label" htmlFor="b-service">Select Treatment / Service *</label>
                    <select
                      id="b-service"
                      className="field-select"
                      value={booking.service}
                      onChange={(e) => setBooking({ ...booking, service: e.target.value })}
                    >
                      {SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.title}>
                          {srv.title}
                        </option>
                      ))}
                      <option value="General Checkup & Ultrasonic Cleaning">
                        General Checkup &amp; Ultrasonic Cleaning
                      </option>
                    </select>
                  </div>

                  <div className="grid-2" style={{ gap: 16 }}>
                    <div>
                      <label className="field-label" htmlFor="b-doc">Preferred Specialist</label>
                      <select
                        id="b-doc"
                        className="field-select"
                        value={booking.doctor}
                        onChange={(e) => setBooking({ ...booking, doctor: e.target.value })}
                      >
                        <option value="Any Available MDS Specialist">Any Available MDS Specialist</option>
                        {DOCTORS.map((doc) => (
                          <option key={doc.name} value={doc.name}>
                            {doc.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="field-label" htmlFor="b-date">Preferred Date *</label>
                      <input
                        id="b-date"
                        type="date"
                        required
                        className="field-input"
                        value={booking.date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setBooking({ ...booking, date: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="field-label">Select Time Slot *</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                      {TIME_SLOTS.map((slot) => {
                        const active = booking.timeSlot === slot;
                        return (
                          <GlossyButton
                            key={slot}
                            variant={active ? 'plum' : 'pearl'}
                            size="sm"
                            onClick={() => setBooking({ ...booking, timeSlot: slot })}
                          >
                            <Clock size={13} />
                            <span>{slot}</span>
                          </GlossyButton>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="field-label" htmlFor="b-notes">Symptoms or Notes (Optional)</label>
                    <textarea
                      id="b-notes"
                      rows={3}
                      className="field-textarea"
                      placeholder="Briefly mention tooth sensitivity, implant inquiry, or preferred callback time..."
                      value={booking.notes}
                      onChange={(e) => setBooking({ ...booking, notes: e.target.value })}
                    />
                  </div>

                  <GlossyButton type="submit" variant="amber" size="lg" style={{ width: '100%', marginTop: 4 }}>
                    <CalendarCheck size={18} />
                    <span>Confirm Appointment Slot</span>
                  </GlossyButton>
                </form>
              )}
            </div>

            {/* Right Column Clinic Reassurance */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div className="luxury-card" style={{ overflow: 'hidden' }}>
                <img
                  src="/images/consultation.jpg"
                  alt="Dental Consultation at Dondapati Dental Vijayawada"
                  style={{ width: '100%', height: 270, objectFit: 'cover' }}
                />
                <div style={{ padding: 26 }}>
                  <div className="eyebrow">What to Expect</div>
                  <h3 style={{ fontSize: '1.6rem', color: 'var(--plum-950)', margin: '0 0 12px' }}>
                    Your First Visit at Dondapati Dental
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, color: 'var(--ink-700)', fontSize: '0.94rem' }}>
                    <div style={{ display: 'flex', gap: 10 }}>
                      <ShieldCheck size={18} color="#138052" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>Comprehensive digital oral examination &amp; low-radiation scan review if required.</span>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                      <ShieldCheck size={18} color="#138052" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>One-on-one consultation with a senior MDS specialist without rushing.</span>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                      <ShieldCheck size={18} color="#138052" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>Clear, written treatment timeline and transparent fee estimate before any procedure.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="luxury-card"
                style={{
                  padding: 26,
                  background: 'linear-gradient(135deg, #3A103B 0%, #551656 100%)',
                  color: '#fff'
                }}
              >
                <h3 className="font-serif" style={{ fontSize: '1.55rem', color: '#fff', margin: '0 0 12px' }}>
                  Need Urgent Dental Relief Today?
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.84)', fontSize: '0.93rem', margin: '0 0 18px' }}>
                  Experiencing acute toothache, swelling, or a broken crown in Vijayawada? Call our priority emergency line for same-day pain relief.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18, fontSize: '0.92rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <MapPin size={16} color="#F5A345" />
                    <span>MG Road, Near Benz Circle, Vijayawada</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Phone size={16} color="#F5A345" />
                    <span>{CLINIC_INFO.mobile}</span>
                  </div>
                </div>
                <GlossyButton href={`tel:${CLINIC_INFO.mobile.replace(/\s+/g, '')}`} variant="amber" size="sm">
                  <Phone size={15} />
                  <span>Call Emergency Desk</span>
                </GlossyButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
