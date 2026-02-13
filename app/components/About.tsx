'use client';

import { useEffect, useRef, useState } from 'react';
import { MdStar, MdAccessTime, MdHome, MdVerifiedUser } from 'react-icons/md';
import styles from './About.module.css';

export default function About() {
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
                <span className={styles.yearText}>منذ</span>
              </div>
            </div>
          </div>

          <div className={`${styles.aboutContent} ${isVisible ? styles.visible : ''}`}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.titleArabic}>من نحن</span>
              <span className={styles.titleEnglish}>About Us</span>
            </h2>
            
            <div className={styles.contentText}>
              <p className={styles.arabicParagraph}>
                تأسست شركة ZA Gıda في عام 1998، ومنذ ذلك الحين ونحن نقدم منتجات غذائية عالية الجودة للأسواق المحلية والدولية. 
                مع أكثر من 26 عامًا من الخبرة، أصبحنا اسمًا موثوقًا في صناعة المنتجات الغذائية.
              </p>
              
              <p className={styles.englishParagraph}>
                Founded in 1998, ZA Gıda has been delivering premium food products to local and international markets. 
                With over 26 years of experience, we have become a trusted name in the food products industry.
              </p>

              <div className={styles.values}>
                <div className={styles.valueCard}>
                  <div className={styles.valueIcon}>
                    <MdStar size={48} />
                  </div>
                  <h3 className={styles.valueTitle}>الجودة</h3>
                  <p className={styles.valueText}>Quality</p>
                </div>

                <div className={styles.valueCard}>
                  <div className={styles.valueIcon}>
                    <MdAccessTime size={48} />
                  </div>
                  <h3 className={styles.valueTitle}>الاستمرارية</h3>
                  <p className={styles.valueText}>Continuity</p>
                </div>

                <div className={styles.valueCard}>
                  <div className={styles.valueIcon}>
                    <MdHome size={48} />
                  </div>
                  <h3 className={styles.valueTitle}>الثقة</h3>
                  <p className={styles.valueText}>Trust</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

