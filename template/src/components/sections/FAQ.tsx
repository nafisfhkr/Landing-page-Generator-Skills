'use client';

import React, { useState } from 'react';
import styles from './FAQ.module.css';

interface FAQProps {
  data: {
    section_title?: string;
    section_subtitle?: string;
    icon_style?: string;
    items: Array<{ question: string; answer: string }>;
  };
}

export const FAQ: React.FC<FAQProps> = ({ data }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const title = data.section_title || 'Pertanyaan Umum';
  const iconStyle = data.icon_style || 'plus';

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const getIconClass = (isOpen: boolean) => {
    if (iconStyle === 'caret') {
      return 'ph ph-caret-down';
    } else if (iconStyle === 'arrow-circle') {
      return 'ph ph-arrow-circle-down';
    }
    return 'ph ph-plus';
  };

  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          {data.section_subtitle && <p className="section-subtitle">{data.section_subtitle}</p>}
        </div>

        <div className={styles.accordionList}>
          {data.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const iconClass = getIconClass(isOpen);
            const isPlus = iconStyle === 'plus';

            return (
              <div key={idx} className={styles.faqItem}>
                <button
                  className={`${styles.faqQuestion} ${isOpen ? styles.active : ''}`}
                  onClick={() => toggleFAQ(idx)}
                >
                  <span>{item.question}</span>
                  <span className={`${styles.faqIcon} ${isOpen && isPlus ? styles.rotate45 : ''}`}>
                    <i className={iconClass}></i>
                  </span>
                </button>
                <div className={`${styles.faqAnswer} ${isOpen ? styles.open : ''}`}>
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
