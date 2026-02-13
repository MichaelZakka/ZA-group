'use client';

import { useEffect, useRef, useState } from 'react';
import { MdStorefront, MdCoffeeMaker, MdRestaurant, MdBusiness, MdPublic, MdCake } from 'react-icons/md';
import styles from './TargetAudience.module.css';

const audiences = [
  {
    id: 1,
    nameAr: 'تجار الجملة',
    nameEn: 'Wholesale Traders',
    icon: <MdStorefront size={64} />,
  },
  {
    id: 2,
    nameAr: 'المقاهي والكافيهات',
    nameEn: 'Cafés & Coffee Shops',
    icon: <MdCoffeeMaker size={64} />,
  },
  {
    id: 3,
    nameAr: 'المطاعم',
    nameEn: 'Restaurants',
    icon: <MdRestaurant size={64} />,
  },
  {
    id: 4,
    nameAr: 'شركات الأغذية',
    nameEn: 'Food Companies',
    icon: <MdBusiness size={64} />,
  },
  {
    id: 5,
    nameAr: 'الموزعون المحليون والدوليون',
    nameEn: 'Local & International Distributors',
    icon: <MdPublic size={64} />,
  },
  {
    id: 6,
    nameAr: 'محلات الحلويات',
    nameEn: 'Confectionery Shops',
    icon: <MdCake size={64} />,
  },
];

export default function TargetAudience() {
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
    <section id="clients" className={styles.targetAudience} ref={sectionRef}>
      <div className="container">
        <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleArabic}>عملاؤنا</span>
            <span className={styles.titleEnglish}>Our Clients</span>
          </h2>
          <p className={styles.subtitle}>
            نخدم مجموعة واسعة من العملاء في قطاع الأغذية
          </p>
        </div>

        <div className={styles.audienceGrid}>
          {audiences.map((audience, index) => (
            <div
              key={audience.id}
              className={`${styles.audienceCard} ${isVisible ? styles.visible : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.audienceIcon}>{audience.icon}</div>
              <h3 className={styles.audienceNameAr}>{audience.nameAr}</h3>
              <p className={styles.audienceNameEn}>{audience.nameEn}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

