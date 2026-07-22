import React from 'react';
import styles from './PAS.module.css';

interface PASProps {
  data: {
    layout_variant?: string;
    section_title?: string;
    section_subtitle?: string;
    image_url?: string;
    image_urls?: string[];
    image_position?: 'left' | 'right';
    problem: string;
    agitation: string;
    solution: string;
  };
}

export const PAS: React.FC<PASProps> = ({ data }) => {
  const variant = data.layout_variant || 'stack';
  const variantClass = styles[variant] || '';
  const imageLeftClass = data.image_position === 'left' ? styles.imageLeft : '';

  const title = data.section_title || 'Analisis Masalah & Solusi';
  const hasImage = Boolean(data.image_url || (data.image_urls && data.image_urls.length > 0));

  return (
    <section className={`section ${styles.pas} ${variantClass} ${imageLeftClass}`} id="pas">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          {data.section_subtitle && <p className="section-subtitle">{data.section_subtitle}</p>}
        </div>

        <div className={styles.pasContentWrapper}>
          <div className={styles.pasContent}>
            <div className={`${styles.pasBlock} ${styles.problem}`}>
              <h3>Masalah Anda</h3>
              <p>{data.problem}</p>
            </div>
            <div className={`${styles.pasBlock} ${styles.agitation}`}>
              <h3>Mengapa Ini Bahaya?</h3>
              <p>{data.agitation}</p>
            </div>
            <div className={`${styles.pasBlock} ${styles.solution}`}>
              <h3>Solusi Kami</h3>
              <p>{data.solution}</p>
            </div>
          </div>

          {hasImage && (
            <div className={styles.pasImageWrapper}>
              <img 
                src={data.image_url || data.image_urls?.[0]} 
                alt={title} 
                title={title}
                loading="lazy" 
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
