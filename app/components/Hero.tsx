'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Hero.module.css';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const { language } = useLanguage();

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
          {language === 'ar' 
            ? 'ZA Gıda - الجودة والثقة منذ 1998'
            : 'ZA Gıda - Quality and Trust Since 1998'
          }
        </h1>
        
        <p className={styles.tagline}>
          {language === 'ar'
            ? 'منتجات غذائية عالية الجودة للاستخدام المهني والتجاري'
            : 'Premium Food Products for Professional & Commercial Use'
          }
        </p>
      </div>
      
      <button 
        className={`${styles.scrollIndicator} ${isVisible ? styles.visible : ''}`} 
        onClick={scrollToNext} 
        aria-label="Scroll down"
      >
        <div className={styles.scrollArrow}></div>
      </button>
    </section>
  );
}

