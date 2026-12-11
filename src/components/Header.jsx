import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Menu, X, CalendarCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import GlossyButton from './GlossyButton';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Our Blog', path: '/blog' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' }
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Clinic Utility Strip */}
      <div className="top-strip">
        <div className="container top-strip-inner">
          <div className="top-strip-items">
            <span className="top-strip-item">
              <MapPin size={14} color="#F09D42" />
              <span>MG Road, Near Benz Circle, Vijayawada</span>
            </span>
            <span className="top-strip-item">
              <Clock size={14} color="#F09D42" />
              <span>Mon–Sat: 9:30 AM – 8:30 PM | Sun: 10:00 AM – 2:00 PM</span>
            </span>
          </div>
          <div className="top-strip-items">
            <a href={`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`} className="top-strip-item">
              <Phone size={14} color="#F09D42" />
              <span>{CLINIC_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header with Dedicated Navigation Tabs */}
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link" onClick={() => setMobileOpen(false)}>
            <div className="brand-logo-wrap">
              <img src="/images/logo.jpg" alt="Dondapati's Dental & Implants Logo" />
            </div>
            <div>
              <div className="brand-text-title">{CLINIC_INFO.name}</div>
              <div className="brand-text-sub">Dental &amp; Implants • Vijayawada</div>
            </div>
          </Link>

          <nav className="nav-tabs-bar" aria-label="Primary Clinic Tabs">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `nav-tab ${isActive ? 'nav-tab--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-cta-desktop">
            <GlossyButton to="/book-appointment" variant="amber" size="sm">
              <CalendarCheck size={16} />
              <span>Book Appointment</span>
            </GlossyButton>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="mobile-drawer">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `nav-tab ${isActive ? 'nav-tab--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div style={{ marginTop: 8 }}>
              <GlossyButton
                to="/book-appointment"
                variant="amber"
                style={{ width: '100%' }}
                onClick={() => setMobileOpen(false)}
              >
                <CalendarCheck size={17} />
                <span>Book Appointment</span>
              </GlossyButton>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
