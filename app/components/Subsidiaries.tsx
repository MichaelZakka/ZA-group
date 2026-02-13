'use client';

import { useEffect, useRef, useState } from 'react';
import { MdWorkOutline } from 'react-icons/md';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Subsidiaries.module.css';

const subsidiaries = [
  {
    id: 1,
    name: {
      ar: 'شركة تابعة 1',
      en: 'Subsidiary Company 1',
    },
    description: {
      ar: 'متخصصة في منتجات الألبان والمشروبات',
      en: 'Specialized in dairy products and beverages',
    },
    scope: {
      ar: 'محلي ودولي',
      en: 'Local & International',
    },
  },
  {
    id: 2,
    name: {
      ar: 'شركة تابعة 2',
      en: 'Subsidiary Company 2',
    },
    description: {
      ar: 'منتجات الحلويات والمخبوزات',
      en: 'Confectionery and bakery products',
    },
    scope: {
      ar: 'محلي',
      en: 'Local',
    },
  },
  {
    id: 3,
    name: {
      ar: 'شركة تابعة 3',
      en: 'Subsidiary Company 3',
    },
    description: {
      ar: 'التوزيع والخدمات اللوجستية',
      en: 'Distribution and logistics services',
    },
    scope: {
      ar: 'دولي',
      en: 'International',
    },
  },
];

export default function Subsidiaries() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedSubsidiary, setSelectedSubsidiary] = useState<number | null>(null);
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

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSubsidiary(null);
      }
    };

    if (selectedSubsidiary !== null) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [selectedSubsidiary]);

  const handleLearnMore = (id: number) => {
    setSelectedSubsidiary(id);
  };

  const closeModal = () => {
    setSelectedSubsidiary(null);
  };

  const selectedData = selectedSubsidiary 
    ? subsidiaries.find(s => s.id === selectedSubsidiary)
    : null;

  return (
    <section className={styles.subsidiaries} ref={sectionRef}>
      <div className="container">
        <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
          <h2 className={styles.sectionTitle}>
            {language === 'ar' ? 'الشركات التابعة' : 'Subsidiary Companies'}
          </h2>
          <p className={styles.subtitle}>
            {language === 'ar' 
              ? 'شبكة من الشركات المتخصصة تحت مظلة ZA Gıda'
              : 'A network of specialized companies under the ZA Gıda umbrella'
            }
          </p>
        </div>

        <div className={styles.subsidiariesContainer}>
          <div className={styles.subsidiariesScroll}>
            {subsidiaries.map((subsidiary, index) => (
              <div
                key={subsidiary.id}
                className={`${styles.subsidiaryCard} ${isVisible ? styles.visible : ''}`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className={styles.cardHeader}>
                  <div className={styles.cardIcon}>
                    <MdWorkOutline size={56} />
                  </div>
                  <div className={styles.scopeBadge}>{subsidiary.scope[language]}</div>
                </div>
                
                <h3 className={styles.subsidiaryName}>{subsidiary.name[language]}</h3>
                <p className={styles.subsidiaryDesc}>{subsidiary.description[language]}</p>
                
                <div className={styles.cardFooter}>
                  <button 
                    className={styles.learnMore}
                    onClick={() => handleLearnMore(subsidiary.id)}
                    type="button"
                  >
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedSubsidiary !== null && selectedData && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={closeModal} aria-label="Close">
              ×
            </button>
            <div className={styles.modalHeader}>
              <div className={styles.modalIcon}>
                <MdWorkOutline size={64} />
              </div>
              <div className={styles.modalScopeBadge}>{selectedData.scope[language]}</div>
            </div>
            <h3 className={styles.modalTitle}>{selectedData.name[language]}</h3>
            <p className={styles.modalDescription}>{selectedData.description[language]}</p>
            <div className={styles.modalDetails}>
              <p className={styles.modalDetailText}>
                {language === 'ar'
                  ? 'هذه شركة تابعة متخصصة تحت مظلة ZA Gıda، تقدم منتجات وخدمات عالية الجودة للأسواق المحلية والدولية.'
                  : 'This is a specialized subsidiary company under the ZA Gıda umbrella, delivering high-quality products and services to local and international markets.'
                }
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

