'use client';

import { useEffect, useRef, useState } from 'react';
import { MdWorkOutline } from 'react-icons/md';
import styles from './Subsidiaries.module.css';

const subsidiaries = [
  {
    id: 1,
    name: 'شركة تابعة 1',
    nameEn: 'Subsidiary Company 1',
    description: 'متخصصة في منتجات الألبان والمشروبات',
    descriptionEn: 'Specialized in dairy products and beverages',
    scope: 'محلي ودولي',
  },
  {
    id: 2,
    name: 'شركة تابعة 2',
    nameEn: 'Subsidiary Company 2',
    description: 'منتجات الحلويات والمخبوزات',
    descriptionEn: 'Confectionery and bakery products',
    scope: 'محلي',
  },
  {
    id: 3,
    name: 'شركة تابعة 3',
    nameEn: 'Subsidiary Company 3',
    description: 'التوزيع والخدمات اللوجستية',
    descriptionEn: 'Distribution and logistics services',
    scope: 'دولي',
  },
];

export default function Subsidiaries() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.subsidiaries} ref={sectionRef}>
      <div className="container">
        <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleArabic}>الشركات التابعة</span>
            <span className={styles.titleEnglish}>Subsidiary Companies</span>
          </h2>
          <p className={styles.subtitle}>
            شبكة من الشركات المتخصصة تحت مظلة ZA Gıda
          </p>
        </div>

        <div className={styles.subsidiariesContainer}>
          <div className={styles.subsidiariesScroll}>
            {subsidiaries.map((subsidiary, index) => (
              <div
                key={subsidiary.id}
                className={`${styles.subsidiaryCard} ${isVisible ? styles.visible : ''}`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className={styles.cardHeader}>
                  <div className={styles.cardIcon}>
                    <MdWorkOutline size={56} />
                  </div>
                  <div className={styles.scopeBadge}>{subsidiary.scope}</div>
                </div>
                
                <h3 className={styles.subsidiaryNameAr}>{subsidiary.name}</h3>
                <h4 className={styles.subsidiaryNameEn}>{subsidiary.nameEn}</h4>
                
                <p className={styles.subsidiaryDescAr}>{subsidiary.description}</p>
                <p className={styles.subsidiaryDescEn}>{subsidiary.descriptionEn}</p>
                
                <div className={styles.cardFooter}>
                  <span className={styles.learnMore}>اعرف المزيد ←</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

