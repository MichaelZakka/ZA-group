'use client';

import { useEffect, useRef, useState } from 'react';
import { MdVisibility, MdTrackChanges } from 'react-icons/md';
import styles from './Vision.module.css';

export default function Vision() {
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
    <section id="vision" className={styles.vision} ref={sectionRef}>
      <div className="container">
        <div className={styles.visionGrid}>
          <div className={`${styles.visionCard} ${isVisible ? styles.visible : ''}`}>
            <div className={styles.cardIcon}>
              <MdVisibility size={68} />
            </div>
            <h3 className={styles.cardTitleAr}>رؤيتنا</h3>
            <h4 className={styles.cardTitleEn}>Our Vision</h4>
            <p className={styles.cardTextAr}>
              أن نكون الشركة الرائدة في صناعة المنتجات الغذائية، معروفين بالجودة العالية والابتكار المستمر في خدمة عملائنا.
            </p>
            <p className={styles.cardTextEn}>
              To be the leading company in the food products industry, known for high quality and continuous innovation in serving our customers.
            </p>
            <div className={styles.cardAccent}></div>
          </div>

          <div className={`${styles.visionCard} ${isVisible ? styles.visible : ''}`} style={{ animationDelay: '0.2s' }}>
            <div className={styles.cardIcon}>
              <MdTrackChanges size={68} />
            </div>
            <h3 className={styles.cardTitleAr}>مهمتنا</h3>
            <h4 className={styles.cardTitleEn}>Our Mission</h4>
            <p className={styles.cardTextAr}>
              تقديم منتجات غذائية موثوقة وعالية الجودة تلبي احتياجات السوق المحلي والدولي، مع الالتزام بأعلى معايير الجودة والسلامة.
            </p>
            <p className={styles.cardTextEn}>
              To provide reliable, high-quality food products that meet local and international market needs, while maintaining the highest quality and safety standards.
            </p>
            <div className={styles.cardAccent}></div>
          </div>
        </div>
      </div>
    </section>
  );
}

