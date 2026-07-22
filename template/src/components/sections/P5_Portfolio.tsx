import React from 'react';
import styles from './P5_Portfolio.module.css';
import type { PortfolioConfig } from '@/types/config';

interface PortfolioProps {
  data?: PortfolioConfig;
}

export const P5_Portfolio: React.FC<PortfolioProps> = ({ data }) => {
  if (!data || !data.items || data.items.length === 0) {
    return null;
  }

  const title = data.section_title || 'Portofolio Karya';

  return (
    <section className="section" id="portfolio">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          {data.section_subtitle && <p className="section-subtitle">{data.section_subtitle}</p>}
        </div>

        <div className={styles.portfolioGrid}>
          {data.items.map((item, idx) => (
            <div key={idx} className={styles.portfolioItem}>
              <img src={item.image_url} alt={item.project_name} title={item.project_name} loading="lazy" />
              <div className={styles.portfolioOverlay}>
                <h3>{item.project_name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
