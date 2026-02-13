'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToNext = () => {
    const aboutSection = document.getElementById('about');
    aboutSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero}>
      <div className={`${styles.heroContent} ${isVisible ? styles.visible : ''}`}>
        <div className={styles.logoContainer}>
          <Image
            src="/logo.png"
            alt="ZA Gıda Logo"
            width={300}
            height={150}
            priority
            className={styles.logoImage}
          />
        </div>
        
        <h1 className={styles.headline}>
          <span className={styles.arabicText}>ZA Gıda - الجودة والثقة منذ 1998</span>
        </h1>
        
        <p className={styles.tagline}>
          منتجات غذائية عالية الجودة للاستخدام المهني والتجاري
        </p>
        
        <p className={styles.taglineEnglish}>
          Premium Food Products for Professional & Commercial Use
        </p>

        <button className={styles.scrollIndicator} onClick={scrollToNext} aria-label="Scroll down">
          <div className={styles.scrollArrow}></div>
        </button>
      </div>
    </section>
  );
}

