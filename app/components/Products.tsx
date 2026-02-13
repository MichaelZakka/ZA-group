'use client';

import { useEffect, useRef, useState } from 'react';
import { MdLocalCafe, MdIcecream, MdEmojiFoodBeverage, MdCookie } from 'react-icons/md';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Products.module.css';

const products = [
  {
    id: 1,
    name: { ar: 'السحلب', en: 'Salep' },
    description: { ar: 'مشروب تقليدي دافئ ولذيذ', en: 'Traditional warm and delicious drink' },
    icon: <MdLocalCafe size={80} />,
  },
  {
    id: 2,
    name: { ar: 'كريم شانتيه', en: 'Cream Chantilly' },
    description: { ar: 'كريمة خفيفة مثالية للحلويات', en: 'Light cream perfect for desserts' },
    icon: <MdIcecream size={80} />,
  },
  {
    id: 3,
    name: { ar: 'الشوكولا الساخنة', en: 'Hot Chocolate' },
    description: { ar: 'شوكولاتة غنية وكريمية', en: 'Rich and creamy chocolate' },
    icon: <MdEmojiFoodBeverage size={80} />,
  },
  {
    id: 4,
    name: { ar: 'الكراميل', en: 'Caramel' },
    description: { ar: 'نكهة كراميل غنية ولذيذة', en: 'Rich and delicious caramel flavor' },
    icon: <MdCookie size={80} />,
  },
];

export default function Products() {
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
    <section id="products" className={styles.products} ref={sectionRef}>
      <div className="container">
        <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
          <h2 className={styles.sectionTitle}>
            {language === 'ar' ? 'منتجاتنا' : 'Our Products'}
          </h2>
          <p className={styles.subtitle}>
            {language === 'ar'
              ? 'منتجات عالية الجودة للاستخدام المهني والتجاري'
              : 'Premium quality products for professional and commercial use'
            }
          </p>
        </div>

        <div className={styles.productsGrid}>
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`${styles.productCard} ${isVisible ? styles.visible : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.productIcon}>{product.icon}</div>
              <h3 className={styles.productName}>{product.name[language]}</h3>
              <p className={styles.productDesc}>{product.description[language]}</p>
              <div className={styles.productBadge}>
                <span>{language === 'ar' ? 'منتج احترافي' : 'Professional Product'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

