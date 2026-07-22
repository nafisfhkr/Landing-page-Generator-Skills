import React from 'react';
import styles from './GridLayanan.module.css';

interface GridLayananProps {
  data: {
    layout_variant?: string;
    section_title?: string;
    section_subtitle?: string;
    items: Array<{ icon: string; title: string; description: string }>;
  };
}

export const GridLayanan: React.FC<GridLayananProps> = ({ data }) => {
  const variant = data.layout_variant || '3-cols';
  const variantClass = variant === '2-cols' 
    ? styles.cols2 
    : variant === '4-cols' 
    ? styles.cols4 
    : variant === 'list' 
    ? styles.list 
    : styles.cols3;

  const title = data.section_title || 'Layanan Kami';

  return (
    <section className="section" id="layanan">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          {data.section_subtitle && <p className="section-subtitle">{data.section_subtitle}</p>}
        </div>

        <div className={`${styles.grid} ${variantClass}`}>
          {data.items.map((item, idx) => (
            <div key={idx} className={styles.gridItem}>
              <div 
                className={styles.gridIcon}
                dangerouslySetInnerHTML={{ 
                  __html: item.icon.includes('<i') 
                    ? item.icon 
                    : `<i class="ph ph-${item.icon}"></i>` 
                }} 
              />
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
