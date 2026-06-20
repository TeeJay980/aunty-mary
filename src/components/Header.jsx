import React, { useState } from 'react';

const TikTokIcon = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const InstagramIcon = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const PhoneIcon = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const WhatsAppIcon = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

const MenuIcon = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const CloseIcon = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo-container">
           <img src="/logo.png" alt="Mary Williams Logo" className="logo" />
           <span className="logo-text gold-text">Mary Williams</span>
        </div>
        
        {/* Desktop Nav */}
        <nav className="social-nav desktop-nav">
          <a href="https://tiktok.com/@MayBills" target="_blank" rel="noreferrer" className="social-link" title="TikTok">
            <TikTokIcon size={20} />
            <span className="social-name">MayBills</span>
          </a>
          <a href="https://instagram.com/marywilliams_maybills" target="_blank" rel="noreferrer" className="social-link" title="Instagram">
            <InstagramIcon size={20} />
            <span className="social-name">marywilliams_maybills</span>
          </a>
          <a href="https://facebook.com/May Bills" target="_blank" rel="noreferrer" className="social-link" title="Facebook">
            <FacebookIcon size={20} />
            <span className="social-name">May Bills</span>
          </a>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button className="mobile-menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <CloseIcon size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-content">
             <a href="https://tiktok.com/@MayBills" target="_blank" rel="noreferrer" className="mobile-link"><TikTokIcon size={24} /> TikTok</a>
             <a href="https://instagram.com/marywilliams_maybills" target="_blank" rel="noreferrer" className="mobile-link"><InstagramIcon size={24} /> Instagram</a>
             <a href="https://facebook.com/May Bills" target="_blank" rel="noreferrer" className="mobile-link"><FacebookIcon size={24} /> Facebook</a>
             <div className="mobile-divider"></div>
             <a href="tel:+2348068800119" className="mobile-link gold-btn-mobile"><PhoneIcon size={20} /> +234 806 880 0119</a>
             <a href="https://wa.me/2348068800119" target="_blank" rel="noreferrer" className="mobile-link green-btn-mobile"><WhatsAppIcon size={20} /> WhatsApp</a>
          </div>
        </div>
      )}
    </header>
  );
}
