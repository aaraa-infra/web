'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function IndustrialHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="ip-header" role="banner">
      <div className="ip-nav-inner">
        <Link href="/" className="ip-logo-link" aria-label="AARAA Infrastructure Home">
          <img
            src="/image/logo/logo-black.png"
            alt="AARAA Infrastructure Logo"
            width={1024}
            height={399}
            decoding="async"
          />
        </Link>

        <nav aria-label="Primary Navigation">
          <ul className="ip-nav-links">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/industrial-projects">Industrial Projects</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/completed-projects">Portfolio</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/contact-us">Contact</Link></li>
          </ul>
        </nav>

        <a href="#project-enquiry" className="ip-nav-cta">
          Discuss Project
        </a>

        <button
          type="button"
          className="ip-burger"
          aria-expanded={menuOpen}
          aria-controls="ip-mobile-nav"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav
        id="ip-mobile-nav"
        className={`ip-mobile-drawer ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation"
      >
        <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link href="/about" onClick={() => setMenuOpen(false)}>About AARAA</Link>
        <Link href="/industrial-projects" onClick={() => setMenuOpen(false)}>Industrial Projects Hub</Link>
        <Link href="/services" onClick={() => setMenuOpen(false)}>Services</Link>
        <Link href="/completed-projects" onClick={() => setMenuOpen(false)}>Portfolio</Link>
        <Link href="/blog" onClick={() => setMenuOpen(false)}>Blog</Link>
        <Link href="/contact-us" onClick={() => setMenuOpen(false)}>Contact Us</Link>
        <a href="#project-enquiry" onClick={() => setMenuOpen(false)}>Discuss Your Project</a>
      </nav>
    </header>
  );
}
