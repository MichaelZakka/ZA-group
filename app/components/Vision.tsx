'use client';

import { useEffect, useRef, useState } from 'react';
import { MdTrackChanges } from 'react-icons/md';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Vision.module.css';

const visionData = [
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

  const mission = visionData[0];
  return (
    <section id="vision" className={styles.vision} ref={sectionRef}>
      <div className="container">
        <div className={`${styles.missionBlock} ${isVisible ? styles.visible : ''}`}>
          <div className={styles.missionIcon}>{mission.icon}</div>
          <h2 className={styles.missionTitle}>{mission.title[language]}</h2>
          <p className={styles.missionText}>{mission.text[language]}</p>
        </div>
      </div>
    </section>
  );
}

