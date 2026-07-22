import React from 'react';
import styles from './Testimonial.module.css';

interface TestimonialProps {
  data: {
    section_title?: string;
    section_subtitle?: string;
    items: Array<{ name: string; avatar_url?: string; feedback: string }>;
  };
}

export const Testimonial: React.FC<TestimonialProps> = ({ data }) => {
  const title = data.section_title || 'Apa Kata Klien Kami';

  return (
    <section className="section" id="testimonial">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          {data.section_subtitle && <p className="section-subtitle">{data.section_subtitle}</p>}
        </div>

        <div className={styles.testimonialGrid}>
          {data.items.map((item, idx) => (
            <div key={idx} className={styles.testiCard}>
              <p>&ldquo;{item.feedback}&rdquo;</p>
              <div className={styles.testiUser}>
                {item.avatar_url && (
                  <img src={item.avatar_url} alt={item.name} title={item.name} className={styles.testiAvatar} loading="lazy" />
                )}
                <span className={styles.name}>{item.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
