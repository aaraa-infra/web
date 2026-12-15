'use client';

import { useRef } from 'react';
import Link from 'next/link';

export default function RelatedStoriesCarousel({ stories }) {
  const trackRef = useRef(null);

  const scrollByAmount = (direction) => {
    if (!trackRef.current) return;
    const distance = 360 * direction;
    trackRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <div style={{ position: 'relative' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '10px',
          marginBottom: '16px',
        }}
      >
        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label="Scroll stories left"
          className="ip-btn ip-btn--secondary"
          style={{ padding: '8px 14px', minWidth: '44px' }}
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label="Scroll stories right"
          className="ip-btn ip-btn--secondary"
          style={{ padding: '8px 14px', minWidth: '44px' }}
        >
          →
        </button>
      </div>

      <div
        ref={trackRef}
        style={{
          display: 'flex',
          gap: '20px',
          overflowX: 'auto',
          scrollBehavior: 'smooth',
          scrollSnapType: 'x mandatory',
          paddingBottom: '8px',
        }}
      >
        {stories.map((story) => (
          <Link
            key={story.slug}
            href={story.slug}
            className="ip-link-card"
            style={{
              flex: '0 0 320px',
              scrollSnapAlign: 'start',
            }}
          >
            <div className="ip-link-card-thumb">
              <img
                src={story.image}
                alt={story.title}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="ip-link-card-body">
              <span className="ip-link-card-kicker">{story.category}</span>
              <h3>{story.title}</h3>
              <p style={{ marginTop: 'auto', color: 'var(--ip-red)', fontWeight: 600 }}>
                Read story →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
