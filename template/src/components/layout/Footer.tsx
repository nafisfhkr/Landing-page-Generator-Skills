import React from 'react';

interface FooterProps {
  trustBadge?: string;
  copyright: string;
}

export const Footer: React.FC<FooterProps> = ({ trustBadge, copyright }) => {
  return (
    <>
      {trustBadge && (
        <section id="trust-badge-section" className="section trust-badge-section" style={{ paddingBottom: 0 }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <div className="trust-badge" style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
              {trustBadge}
            </div>
          </div>
        </section>
      )}

      <footer id="footer" style={{ background: 'var(--bg-dark)', color: '#fff', textAlign: 'center', padding: 'var(--space-lg) 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="copyright" style={{ color: 'var(--secondary-color)', fontSize: '0.9rem', letterSpacing: '1px' }}>
            {copyright}
          </div>
        </div>
      </footer>
    </>
  );
};
