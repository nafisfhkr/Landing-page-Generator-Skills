import React from 'react';
import styles from './P1_Hero.module.css';
import type { HeroConfig } from '@/types/config';

interface HeroProps {
  data: HeroConfig;
}

export const P1_Hero: React.FC<HeroProps> = ({ data }) => {
  const variant = data.layout_variant || 'split-left';
  const variantClass = variant === 'split-right' 
    ? styles.splitRight 
    : variant === 'center' 
    ? styles.center 
    : '';

  return (
    <section className={`section ${styles.hero} ${variantClass}`} id="hero">
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <h1 dangerouslySetInnerHTML={{ __html: data.headline }} />
          <p>{data.subheadline}</p>

          {data.stats && data.stats.length > 0 && (
            <div className={styles.heroStats}>
              {data.stats.map((stat, idx) => (
                <div key={idx} className={styles.statItem}>
                  {stat.icon && (
                    <div 
                      className={styles.statIcon} 
                      dangerouslySetInnerHTML={{ __html: stat.icon.includes('<i') ? stat.icon : `<i class="ph ph-${stat.icon}"></i>` }} 
                    />
                  )}
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          )}

          <a 
            href={data.cta_link || '#cta'} 
            className="btn btn-primary btn-large"
            {...(data.cta_link ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {data.cta_text}
          </a>
        </div>

        <div className={styles.heroImageWrapper}>
          <img 
            src={data.image_url || 'https://picsum.photos/1080/720?random=1'} 
            alt="Hero Visual" 
            title={data.headline.replace(/<[^>]*>?/gm, '')}
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
};
