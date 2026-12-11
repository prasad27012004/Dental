import React, { useState } from 'react';
import { BookOpen, Clock, X, CalendarCheck } from 'lucide-react';
import { BLOG_POSTS } from '../data/clinicData';
import GlossyButton from '../components/GlossyButton';

export default function BlogPage() {
  const categories = ['All', ...new Set(BLOG_POSTS.map((p) => p.category))];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);

  const posts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="page-shell">
      <section className="page-hero-banner">
        <div className="container">
          <div className="eyebrow" style={{ background: 'rgba(255,255,255,0.14)', borderColor: 'rgba(255,255,255,0.28)', color: '#F5A345' }}>
            Our Blog &bull; Patient Education
          </div>
          <h1>Dental Insights &amp; Oral Health Guides</h1>
          <p>
            Evidence-based guidance from our Vijayawada dental specialists on implants, painless root canals, smile design, clear aligners, and lifelong family oral care.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 38 }}>
            {categories.map((cat) => (
              <GlossyButton
                key={cat}
                variant={selectedCategory === cat ? 'plum' : 'pearl'}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
              >
                <span>{cat}</span>
              </GlossyButton>
            ))}
          </div>

          <div className="grid-3">
            {posts.map((post) => (
              <article key={post.id} className="luxury-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: 210, overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={post.image}
                    alt={post.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: 14,
                      left: 14,
                      background: 'rgba(37, 10, 38, 0.86)',
                      color: '#fff',
                      padding: '5px 12px',
                      borderRadius: 999,
                      fontSize: '0.74rem',
                      fontWeight: 600
                    }}
                  >
                    {post.category}
                  </span>
                </div>

                <div style={{ padding: 24, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: '0.8rem', color: 'var(--ink-500)', marginBottom: 10 }}>
                    <span>{post.date}</span>
                    <span>&bull;</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={13} />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 style={{ fontSize: '1.42rem', color: 'var(--plum-950)', margin: '0 0 10px' }}>
                    {post.title}
                  </h2>

                  <p style={{ fontSize: '0.92rem', color: 'var(--ink-700)', margin: '0 0 20px', flex: 1 }}>
                    {post.excerpt}
                  </p>

                  <div>
                    <GlossyButton variant="plum" size="sm" onClick={() => setActivePost(post)}>
                      <BookOpen size={15} />
                      <span>Read Article</span>
                    </GlossyButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activePost && (
        <div className="modal-backdrop" onClick={() => setActivePost(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ position: 'relative', height: 260 }}>
              <img
                src={activePost.image}
                alt={activePost.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActivePost(null)}
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  border: 'none',
                  background: 'rgba(255,255,255,0.92)',
                  color: 'var(--plum-950)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.2)'
                }}
              >
                <X size={20} />
              </button>
            </div>
            <div style={{ padding: 32 }}>
              <div className="eyebrow eyebrow--amber">{activePost.category}</div>
              <h2 className="font-serif" style={{ fontSize: '2rem', color: 'var(--plum-950)', margin: '0 0 8px' }}>
                {activePost.title}
              </h2>
              <div style={{ fontSize: '0.85rem', color: 'var(--ink-500)', marginBottom: 20 }}>
                Published {activePost.date} &bull; {activePost.readTime} &bull; Dondapati Dental Editorial Team
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, color: 'var(--ink-700)', fontSize: '0.98rem', marginBottom: 28 }}>
                {activePost.content.map((para, idx) => (
                  <p key={idx} style={{ margin: 0 }}>{para}</p>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <GlossyButton to="/book-appointment" variant="amber" onClick={() => setActivePost(null)}>
                  <CalendarCheck size={16} />
                  <span>Book a Specialist Visit</span>
                </GlossyButton>
                <GlossyButton variant="pearl" onClick={() => setActivePost(null)}>
                  <span>Close Reader</span>
                </GlossyButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
