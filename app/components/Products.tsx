'use client';

import { useEffect, useRef, useState } from 'react';
import { MdLocalCafe, MdIcecream, MdEmojiFoodBeverage, MdCookie } from 'react-icons/md';
import styles from './Products.module.css';

const products = [
  {
    id: 1,
    nameAr: 'السحلب',
    nameEn: 'Salep',
    descriptionAr: 'مشروب تقليدي دافئ ولذيذ',
    descriptionEn: 'Traditional warm and delicious drink',
    icon: <MdLocalCafe size={80} />,
  },
  {
    id: 2,
    nameAr: 'كريم شانتيه',
    nameEn: 'Cream Chantilly',
    descriptionAr: 'كريمة خفيفة مثالية للحلويات',
    descriptionEn: 'Light cream perfect for desserts',
    icon: <MdIcecream size={80} />,
  },
  {
    id: 3,
    nameAr: 'الشوكولا الساخنة',
    nameEn: 'Hot Chocolate',
    descriptionAr: 'شوكولاتة غنية وكريمية',
    descriptionEn: 'Rich and creamy chocolate',
    icon: <MdEmojiFoodBeverage size={80} />,
  },
  {
    id: 4,
    nameAr: 'الكراميل',
    nameEn: 'Caramel',
    descriptionAr: 'نكهة كراميل غنية ولذيذة',
    descriptionEn: 'Rich and delicious caramel flavor',
    icon: <MdCookie size={80} />,
  },
];

export default function Products() {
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
    <section id="products" className={styles.products} ref={sectionRef}>
      <div className="container">
        <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleArabic}>منتجاتنا</span>
            <span className={styles.titleEnglish}>Our Products</span>
          </h2>
          <p className={styles.subtitle}>
            منتجات عالية الجودة للاستخدام المهني والتجاري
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
              <h3 className={styles.productNameAr}>{product.nameAr}</h3>
              <h4 className={styles.productNameEn}>{product.nameEn}</h4>
              <p className={styles.productDescAr}>{product.descriptionAr}</p>
              <p className={styles.productDescEn}>{product.descriptionEn}</p>
              <div className={styles.productBadge}>
                <span>منتج احترافي</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

