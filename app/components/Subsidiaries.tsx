'use client';

import { useEffect, useRef, useState } from 'react';
import { MdWorkOutline, MdClose } from 'react-icons/md';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Subsidiaries.module.css';

const subsidiaries = [
  {
    id: 1,
    name: {
      ar: 'ميلون',
      en: 'Milon',
    },
    description: {
      ar: 'تصنيع منتجاتنا الغذائية: ٣ في ١، كابتشينو، كاكاو مع كريمة، كريم شانتيه، كريم كراميل، بودرة كاسترد، جيلي',
      en: 'Manufactures our food products: 3 in 1, Cappuccino, Cocoa with cream, Cream Shanti, Creme caramel, Custard powder, Jelly',
    },
    scope: {
      ar: 'محلي ودولي',
      en: 'Local & International',
    },
    fullDescription: {
      ar: 'ميلون شركة تابعة تحت مظلة ZA Gıda، متخصصة في تصنيع المنتجات الغذائية. ننتج المشروبات والحلويات التي تقدمها ZA Gıda: ٣ في ١، كابتشينو، كاكاو مع كريمة، كريم شانتيه (شوكولا وفراولة)، كريم كراميل، بودرة الكاسترد، وجيلي (موز وكرز). نلتزم بأعلى معايير الجودة والسلامة.',
      en: 'Milon is a subsidiary under the ZA Gıda umbrella, specialized in manufacturing food products. We produce the beverages and desserts offered by ZA Gıda: 3 in 1, Cappuccino, Cocoa with cream, Cream Shanti (chocolate and strawberry), Creme caramel, Custard powder, and Jelly (banana and cherry). We maintain the highest quality and safety standards.',
    },
    keyAreas: {
      ar: ['٣ في ١ وكابتشينو', 'كاكاو مع كريمة', 'كريم شانتيه (شوكولا، فراولة)', 'كريم كراميل', 'بودرة الكاسترد', 'جيلي (موز، كرز)', 'التصدير المحلي والدولي', 'ضمان الجودة'],
      en: ['3 in 1 & Cappuccino', 'Cocoa with cream', 'Cream Shanti (chocolate, strawberry)', 'Creme caramel', 'Custard powder', 'Jelly (banana, cherry)', 'Local & international export', 'Quality assurance'],
    },
    images: [
      'https://placehold.co/500x320/2a693f/ffffff?text=Milon',
      'https://placehold.co/500x320/1a4d2e/ffffff?text=ZA+Gida',
    ],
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
              <button
                type="button"
                key={subsidiary.id}
                className={`${styles.subsidiaryCard} ${isVisible ? styles.visible : ''}`}
                style={{ animationDelay: `${index * 0.15}s` }}
                onClick={() => setSelectedSubsidiary(subsidiary.id)}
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
                  <span className={styles.learnMore}>
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedSubsidiary !== null && selectedData && (
        <div
          className={styles.modalOverlay}
          onClick={(e) => e.target === e.currentTarget && closeModal()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="subsidiary-modal-title"
        >
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.modalClose}
              onClick={closeModal}
              aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
            >
              <MdClose size={28} />
            </button>
            <div className={styles.modalHeader}>
              <div className={styles.modalIcon}>
                <MdWorkOutline size={64} />
              </div>
              <div className={styles.modalScopeBadge}>{selectedData.scope[language]}</div>
            </div>
            <h2 id="subsidiary-modal-title" className={styles.modalTitle}>
              {selectedData.name[language]}
            </h2>

            <div className={styles.modalImages}>
              {selectedData.images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${selectedData.name[language]} ${i + 1}`}
                  className={styles.modalImage}
                />
              ))}
            </div>

            <div className={styles.modalDescriptionBlock}>
              <p>{selectedData.fullDescription[language]}</p>
            </div>

            <div className={styles.modalKeyAreas}>
              <h3 className={styles.modalKeyAreasTitle}>
                {language === 'ar' ? 'مجالات العمل' : 'Key Areas'}
              </h3>
              <ul>
                {selectedData.keyAreas[language].map((area, i) => (
                  <li key={i}>{area}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

