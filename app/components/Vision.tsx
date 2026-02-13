'use client';

import { useEffect, useRef, useState } from 'react';
import { MdVisibility, MdTrackChanges } from 'react-icons/md';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Vision.module.css';

const visionData = [
  {
    id: 1,
    icon: <MdVisibility size={68} />,
    title: { ar: 'رؤيتنا', en: 'Our Vision' },
    text: {
      ar: 'أن نكون الشركة الرائدة في صناعة المنتجات الغذائية، معروفين بالجودة العالية والابتكار المستمر في خدمة عملائنا.',
      en: 'To be the leading company in the food products industry, known for high quality and continuous innovation in serving our customers.',
    },
  },
  {
    id: 2,
    icon: <MdTrackChanges size={68} />,
    title: { ar: 'مهمتنا', en: 'Our Mission' },
    text: {
      ar: 'تقديم منتجات غذائية موثوقة وعالية الجودة تلبي احتياجات السوق المحلي والدولي، مع الالتزام بأعلى معايير الجودة والسلامة.',
      en: 'To provide reliable, high-quality food products that meet local and international market needs, while maintaining the highest quality and safety standards.',
    },
  },
];

export default function Vision() {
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
    <section id="vision" className={styles.vision} ref={sectionRef}>
      <div className="container">
        <div className={styles.visionGrid}>
          {visionData.map((item, index) => (
            <div
              key={item.id}
              className={`${styles.visionCard} ${isVisible ? styles.visible : ''}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={styles.cardIcon}>
                {item.icon}
              </div>
              <h3 className={styles.cardTitle}>{item.title[language]}</h3>
              <p className={styles.cardText}>{item.text[language]}</p>
              <div className={styles.cardAccent}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

