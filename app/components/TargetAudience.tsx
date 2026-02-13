'use client';

import { useEffect, useRef, useState } from 'react';
import { MdStorefront, MdCoffeeMaker, MdRestaurant, MdBusiness, MdPublic, MdCake } from 'react-icons/md';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './TargetAudience.module.css';

const audiences = [
  {
    id: 1,
    name: { ar: 'تجار الجملة', en: 'Wholesale Traders' },
    icon: <MdStorefront size={64} />,
  },
  {
    id: 2,
    name: { ar: 'المقاهي والكافيهات', en: 'Cafés & Coffee Shops' },
    icon: <MdCoffeeMaker size={64} />,
  },
  {
    id: 3,
    name: { ar: 'المطاعم', en: 'Restaurants' },
    icon: <MdRestaurant size={64} />,
  },
  {
    id: 4,
    name: { ar: 'شركات الأغذية', en: 'Food Companies' },
    icon: <MdBusiness size={64} />,
  },
  {
    id: 5,
    name: { ar: 'الموزعون المحليون والدوليون', en: 'Local & International Distributors' },
    icon: <MdPublic size={64} />,
  },
  {
    id: 6,
    name: { ar: 'محلات الحلويات', en: 'Confectionery Shops' },
    icon: <MdCake size={64} />,
  },
];

export default function TargetAudience() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();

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
            {language === 'ar' ? 'عملاؤنا' : 'Our Clients'}
          </h2>
          <p className={styles.subtitle}>
            {language === 'ar'
              ? 'نخدم مجموعة واسعة من العملاء في قطاع الأغذية'
              : 'We serve a wide range of clients in the food industry'
            }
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
              <h3 className={styles.audienceName}>{audience.name[language]}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

