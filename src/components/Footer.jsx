import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, CalendarCheck, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import GlossyButton from './GlossyButton';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
              <div className="brand-logo-wrap" style={{ width: 62, height: 62 }}>
                <img src="/images/logo.jpg" alt="Dondapati's Dental & Implants Logo" />
              </div>
              <div>
                <h3 className="font-serif" style={{ margin: 0, fontSize: '1.55rem', color: '#fff' }}>
                  {CLINIC_INFO.fullName}
                </h3>
                <div style={{ fontSize: '0.78rem', color: '#F09D42', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Vijayawada, Andhra Pradesh
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.75)', margin: '0 0 18px', maxWidth: 320 }}>
              Delivering timeless clinical precision in dental implants, painless endodontics, clear aligners, and digital smile design in the heart of Vijayawada.
            </p>
            <GlossyButton to="/book-appointment" variant="amber" size="sm">
              <CalendarCheck size={15} />
              <span>Book Appointment</span>
            </GlossyButton>
          </div>

          {/* Explore Tabs */}
          <div>
            <h4 className="footer-heading">Clinic Tabs</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services &amp; Treatments</Link></li>
              <li><Link to="/blog">Our Blog</Link></li>
              <li><Link to="/gallery">Clinic Gallery</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/book-appointment">Book Appointment</Link></li>
            </ul>
          </div>

          {/* Core Specialties */}
          <div>
            <h4 className="footer-heading">Signature Treatments</h4>
            <ul className="footer-links">
              <li><Link to="/services">Dental Implants &amp; Full Arch</Link></li>
              <li><Link to="/services">Smile Designing &amp; Veneers</Link></li>
              <li><Link to="/services">Single-Visit Root Canal</Link></li>
              <li><Link to="/services">Clear Aligners &amp; Braces</Link></li>
              <li><Link to="/services">CAD/CAM Zirconia Crowns</Link></li>
              <li><Link to="/services">Laser &amp; Pediatric Care</Link></li>
            </ul>
          </div>

          {/* Vijayawada Location */}
          <div>
            <h4 className="footer-heading">Visit Vijayawada Clinic</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.91rem' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <MapPin size={18} color="#F09D42" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{CLINIC_INFO.address}</span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Phone size={17} color="#F09D42" style={{ flexShrink: 0 }} />
                <span>{CLINIC_INFO.phone} / {CLINIC_INFO.mobile}</span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Mail size={17} color="#F09D42" style={{ flexShrink: 0 }} />
                <span>{CLINIC_INFO.email}</span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <Clock size={17} color="#F09D42" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div>Mon–Sat: 9:30 AM – 8:30 PM</div>
                  <div>Sunday: 10:00 AM – 2:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldCheck size={16} color="#1E9C66" />
            <span>ISO-Grade Class-B Sterilization &bull; 3D Digital Diagnostics</span>
          </div>
          <div>
            &copy; {new Date().getFullYear()} {CLINIC_INFO.fullName}, Vijayawada. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
