import React from 'react';

interface FooterProps {
  copyright: string;
}

export const Footer: React.FC<FooterProps> = ({ copyright }) => {
  return (
    <>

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
