'use client';

import { useEffect, useRef, useState } from 'react';
import { MdStar, MdAccessTime, MdHome, MdVerifiedUser } from 'react-icons/md';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './About.module.css';

const values = [
  {
    id: 1,
    icon: <MdStar size={48} />,
    name: { ar: 'الجودة', en: 'Quality' },
  },
  {
    id: 2,
    icon: <MdAccessTime size={48} />,
    name: { ar: 'الاستمرارية', en: 'Continuity' },
  },
  {
    id: 3,
    icon: <MdHome size={48} />,
    name: { ar: 'الثقة', en: 'Trust' },
  },
];

export default function About() {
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
    <section id="about" className={styles.about} ref={sectionRef}>
      <div className="container">
        <div className={styles.aboutGrid}>
          <div className={`${styles.aboutImage} ${isVisible ? styles.visible : ''}`}>
            <div className={styles.imagePlaceholder}>
              <div className={styles.imageIcon}>
                <MdVerifiedUser size={140} color="var(--color-primary-green)" />
              </div>
              <div className={styles.yearBadge}>
                <span className={styles.yearNumber}>1998</span>
                <span className={styles.yearText}>{language === 'ar' ? 'منذ' : 'Since'}</span>
              </div>
            </div>
          </div>

          <div className={`${styles.aboutContent} ${isVisible ? styles.visible : ''}`}>
            <h2 className={styles.sectionTitle}>
              {language === 'ar' ? 'من نحن' : 'About Us'}
            </h2>
            
            <div className={styles.contentText}>
              <p className={styles.paragraph}>
                {language === 'ar'
                  ? 'تأسست شركة ZA Gıda في عام 1998، ومنذ ذلك الحين ونحن نقدم منتجات غذائية عالية الجودة للأسواق المحلية والدولية. مع أكثر من 26 عامًا من الخبرة، أصبحنا اسمًا موثوقًا في صناعة المنتجات الغذائية.'
                  : 'Founded in 1998, ZA Gıda has been delivering premium food products to local and international markets. With over 26 years of experience, we have become a trusted name in the food products industry.'
                }
              </p>

              <div className={styles.values}>
                {values.map((value) => (
                  <div key={value.id} className={styles.valueCard}>
                    <div className={styles.valueIcon}>
                      {value.icon}
                    </div>
                    <h3 className={styles.valueTitle}>{value.name[language]}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

