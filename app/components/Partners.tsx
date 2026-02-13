'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Partners.module.css';

// Partner logos - replace with your actual partner logo paths
const partners = [
  { id: 1, name: 'Partner 1', logo: '/partners/partner1.png' },
  { id: 2, name: 'Partner 2', logo: '/partners/partner2.png' },
  { id: 3, name: 'Partner 3', logo: '/partners/partner3.png' },
  { id: 4, name: 'Partner 4', logo: '/partners/partner4.png' },
  { id: 5, name: 'Partner 5', logo: '/partners/partner5.png' },
  { id: 6, name: 'Partner 6', logo: '/partners/partner6.png' },
  { id: 7, name: 'Partner 7', logo: '/partners/partner7.png' },
  { id: 8, name: 'Partner 8', logo: '/partners/partner8.png' },
];

export default function Partners() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="partners" className={styles.partners} ref={sectionRef}>
      <div className="container">
        <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
          <h2 className={styles.sectionTitle}>
            {language === 'ar' ? 'شركاؤنا' : 'Our Partners'}
          </h2>
          <p className={styles.subtitle}>
            {language === 'ar'
              ? 'نفخر بشراكاتنا مع العلامات التجارية الرائدة في الصناعة'
              : 'Proud to partner with leading brands in the industry'}
          </p>
        </div>
      </div>

      <div className={`${styles.scrollContainer} ${isVisible ? styles.visible : ''}`}>
        <div className={styles.scrollTrack}>
          {/* First set of logos */}
          {partners.map((partner) => (
            <div key={`${partner.id}-1`} className={styles.logoCard}>
              <Image
                src={partner.logo}
                alt={partner.name}
                width={160}
                height={80}
                className={styles.logo}
                onError={(e) => {
                  // Fallback for missing images
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `<div class="${styles.logoPlaceholder}">${partner.name}</div>`;
                  }
                }}
              />
            </div>
          ))}
          {/* Duplicate set 1 for seamless infinite scroll */}
          {partners.map((partner) => (
            <div key={`${partner.id}-2`} className={styles.logoCard}>
              <Image
                src={partner.logo}
                alt={partner.name}
                width={160}
                height={80}
                className={styles.logo}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `<div class="${styles.logoPlaceholder}">${partner.name}</div>`;
                  }
                }}
              />
            </div>
          ))}
          {/* Duplicate set 2 for extra smooth scrolling on wide screens */}
          {partners.map((partner) => (
            <div key={`${partner.id}-3`} className={styles.logoCard}>
              <Image
                src={partner.logo}
                alt={partner.name}
                width={160}
                height={80}
                className={styles.logo}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `<div class="${styles.logoPlaceholder}">${partner.name}</div>`;
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
