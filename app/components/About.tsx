'use client';

import { useEffect, useRef, useState } from 'react';
import { MdLocalCafe, MdSchool, MdPaid, MdVerifiedUser } from 'react-icons/md';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './About.module.css';

const values = [
  {
    id: 1,
    icon: <MdLocalCafe size={48} />,
    name: { ar: 'نستخدم أجود أنواع الكاكاو', en: 'We use the finest types of cocoa' },
  },
  {
    id: 2,
    icon: <MdSchool size={48} />,
    name: { ar: 'يساعد أطفالك على التركيز والدراسة', en: 'Helps your kids to focus and study' },
  },
  {
    id: 3,
    icon: <MdPaid size={48} />,
    name: { ar: 'أسعار منافسة', en: 'Competitive prices' },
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
                  ? 'نحن ZA Gıda، شركتكم لعشاق الشوكولاتة. نعمل منذ 1998 ونحب ما نقدمه لعائلاتكم.'
                  : 'We are ZA Gıda, your go-to for chocolate lovers. We have been doing this since 1998 and we love what we bring to your family.'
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

