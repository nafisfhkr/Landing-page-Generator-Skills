import React from 'react';
import styles from './FinalCTA.module.css';

interface FinalCTAProps {
  data: {
    headline: string;
    cta_text: string;
    image_url?: string;
    image_position?: 'left' | 'right';
  };
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ data }) => {
  const hasImage = Boolean(data.image_url);
  const imageLeftClass = data.image_position === 'left' ? styles.imageLeft : '';
  const hasImageClass = hasImage ? styles.hasImage : '';

  return (
    <section className={`section ${styles.finalCta} ${hasImageClass} ${imageLeftClass}`} id="cta">
      <div className={`container ${styles.ctaContainer}`}>
        <div className={styles.ctaContent}>
          <h2>{data.headline}</h2>
          <a href="#navbar" className="btn btn-large" style={{ backgroundColor: '#fff', color: 'var(--primary-color)' }}>
            {data.cta_text}
          </a>
        </div>

        {hasImage && (
          <div className={styles.ctaImageWrapper}>
            <img src={data.image_url} alt={data.headline} title={data.headline} loading="lazy" />
          </div>
        )}
      </div>
    </section>
  );
};
