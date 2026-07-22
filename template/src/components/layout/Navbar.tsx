'use client';

import React, { useState } from 'react';

interface NavbarProps {
  brand: string;
  logoUrl?: string;
  logoIcon?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ brand, logoUrl, logoIcon }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar" id="navbar">
      <div className="container">
        <div className="brand-logo" id="brand-logo-container">
          {logoUrl ? (
            <img src={logoUrl} alt={brand} />
          ) : logoIcon ? (
            <span className="logo-icon-fallback">
              <i className={`ph ${logoIcon.startsWith('ph-') ? logoIcon : `ph-${logoIcon}`}`}></i>
              {brand}
            </span>
          ) : (
            <span>{brand}</span>
          )}
        </div>
        <button
          className="hamburger-btn"
          id="hamburger-btn"
          aria-label="Toggle Menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className={isOpen ? 'ph ph-x' : 'ph ph-list'}></i>
        </button>
        <ul className={`nav-links ${isOpen ? 'active' : ''}`} id="nav-links">
          <li><a href="#hero" onClick={() => setIsOpen(false)}>Home</a></li>
          <li><a href="#layanan" onClick={() => setIsOpen(false)}>Layanan</a></li>
          <li><a href="#testimonial" onClick={() => setIsOpen(false)}>Portofolio</a></li>
          <li><a href="#faq" onClick={() => setIsOpen(false)}>FAQ</a></li>
        </ul>
      </div>
    </nav>
  );
};
