import React from 'react';
import styles from './WhyUs.module.css';

interface WhyUsProps {
  data: {
    section_title?: string;
    section_subtitle?: string;
    list_style?: string;
    image_url?: string;
    image_urls?: string[];
    image_position?: 'left' | 'right';
    items: string[];
  };
}

export const WhyUs: React.FC<WhyUsProps> = ({ data }) => {
  const title = data.section_title || 'Kenapa Memilih Kami?';
  const listStyle = data.list_style || 'checkmarks';
  const imageLeftClass = data.image_position === 'left' ? styles.imageLeft : '';
  const images = data.image_urls && data.image_urls.length > 0 ? data.image_urls : data.image_url ? [data.image_url] : [];

  return (
    <section className={`section ${imageLeftClass}`} id="why-us">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          {data.section_subtitle && <p className="section-subtitle">{data.section_subtitle}</p>}
        </div>

        <div className={styles.whyUsContentWrapper}>
          <ul className={styles.uspList}>
            {data.items.map((item, idx) => (
              <li key={idx}>
                {listStyle === 'numbers' ? (
                  <span className={styles.indicatorNumber}>{idx + 1}</span>
                ) : listStyle === 'bullets' ? (
                  <span className={styles.indicatorBullet}>&bull;</span>
                ) : (
                  <span className={styles.checkmark}>
                    <i className="ph ph-check-circle"></i>
                  </span>
                )}
                <span className={styles.uspText}>{item}</span>
              </li>
            ))}
          </ul>

          {images.length > 0 && (
            <div className={styles.whyUsImageWrapper}>
              {images.length === 1 ? (
                <img src={images[0]} alt={title} title={title} loading="lazy" />
              ) : (
                <div className={`image-gallery gallery-${Math.min(images.length, 4)}`}>
                  {images.slice(0, 4).map((img, i) => (
                    <img key={i} src={img} alt={`${title} ${i + 1}`} title={`${title} ${i + 1}`} loading="lazy" className={`img-${i}`} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
