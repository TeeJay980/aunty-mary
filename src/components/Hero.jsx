import React from 'react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <h1 className="hero-title animate-on-load">
          Bespoke Sewing & <span className="gold-text">Design</span>
        </h1>
        <p className="hero-subtitle animate-on-load delay-1">
          Discover the latest creations, tips, and behind-the-scenes moments from Mary Williams.
        </p>
        <button className="gold-btn animate-on-load delay-2">Explore Collections</button>
      </div>
    </section>
  );
}
