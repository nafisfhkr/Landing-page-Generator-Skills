import React from 'react';

interface FooterProps {
  copyright: string;
}

export const Footer: React.FC<FooterProps> = ({ copyright }) => {
  return (
    <>

      <footer id="footer" style={{ background: 'var(--bg-dark)', color: '#ffffff', textAlign: 'center', padding: 'var(--space-lg) 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="copyright" style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.95rem', letterSpacing: '0.5px', fontWeight: 500 }}>
            {copyright}
          </div>
        </div>
      </footer>
    </>
  );
};
