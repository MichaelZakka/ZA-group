'use client';

import { useEffect, useRef, useState } from 'react';
import { MdLocalCafe, MdIcecream, MdEmojiFoodBeverage, MdCookie, MdClose } from 'react-icons/md';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Products.module.css';

// Images from public/assets/products/ - copy your app/assets files there
// Use exact filenames including spaces (e.g. "3 in 1 2.PNG")
const ASSETS = '/assets/products';

const products = [
  {
    id: 1,
    name: { ar: '٣ في ١', en: '3 in 1' },
    description: { ar: 'مشروب سريع التحضير بنكهة القهوة والحليب', en: 'Quick-mix drink with coffee and milk flavor' },
    icon: <MdLocalCafe size={80} />,
    fullDescription: {
      ar: 'مشروب ٣ في ١ يجمع القهوة والحليب والسكر في أكياس جاهزة. سريع التحضير ولذيذ في أي وقت.',
      en: '3 in 1 combines coffee, milk, and sugar in ready sachets. Quick to prepare and delicious any time.',
    },
    ingredients: {
      ar: ['قهوة', 'حليب مجفف', 'سكر', 'مستحلب'],
      en: ['Coffee', 'Milk powder', 'Sugar', 'Emulsifier'],
    },
    images: [`${ASSETS}/3 in 1.PNG`, `${ASSETS}/3 in 1 2.PNG`],
  },
  {
    id: 2,
    name: { ar: 'كابتشينو', en: 'Cappuccino' },
    description: { ar: 'قهوة إيطالية مع رغوة الحليب', en: 'Italian-style coffee with milk foam' },
    icon: <MdLocalCafe size={80} />,
    fullDescription: {
      ar: 'كابتشينو بنكهة القهوة الإيطالية مع رغوة الحليب. مشروب دافئ ومريح.',
      en: 'Cappuccino with Italian coffee flavor and milk foam. A warm, comforting drink.',
    },
    ingredients: {
      ar: ['قهوة', 'حليب مجفف', 'سكر', 'كاكاو'],
      en: ['Coffee', 'Milk powder', 'Sugar', 'Cocoa'],
    },
    images: [`${ASSETS}/cappuccino.PNG`, `${ASSETS}/cappuccino 2.PNG`, `${ASSETS}/cappuccino 3.PNG`, `${ASSETS}/cappuccino 4.PNG`],
  },
  {
    id: 3,
    name: { ar: 'كاكاو مع كريمة', en: 'Cocoa with Cream' },
    description: { ar: 'شوكولا غنية مع طبقة كريمة', en: 'Rich chocolate with cream layer' },
    icon: <MdEmojiFoodBeverage size={80} />,
    fullDescription: {
      ar: 'كاكاو فاخر مع كريمة. مشروب دافئ ولذيذ يناسب الصغار والكبار.',
      en: 'Premium cocoa with cream. A warm, delicious drink for all ages.',
    },
    ingredients: {
      ar: ['كاكاو', 'كريمة', 'سكر', 'حليب مجفف', 'فانيلا'],
      en: ['Cocoa', 'Cream', 'Sugar', 'Milk powder', 'Vanilla'],
    },
    images: [`${ASSETS}/cocoa with creama.PNG`, `${ASSETS}/cocoa with creama 2.png`],
  },
  {
    id: 4,
    name: { ar: 'كريم شانتيه (شوكولا، فراولة)', en: 'Cream Shanti (Chocolate, Strawberry)' },
    description: { ar: 'كريمة خفيفة بنكهة الشوكولا والفراولة', en: 'Light cream in chocolate and strawberry flavors' },
    icon: <MdIcecream size={80} />,
    fullDescription: {
      ar: 'كريم شانتيه بنكهتين: شوكولا وفراولة. كريمة مستقرة للحلويات والكيك والمشروبات.',
      en: 'Cream Shanti in two flavors: chocolate and strawberry. Stable cream for desserts, cakes, and drinks.',
    },
    ingredients: {
      ar: ['كريمة', 'سكر', 'شوكولا / فراولة', 'مثبت'],
      en: ['Cream', 'Sugar', 'Chocolate / Strawberry', 'Stabilizer'],
    },
    images: [`${ASSETS}/cream shanti chocolate.png`, `${ASSETS}/cream shanti strawberries.png`],
  },
  {
    id: 5,
    name: { ar: 'كريم كراميل', en: 'Creme Caramel' },
    description: { ar: 'حلوى كراميل كريمية كلاسيكية', en: 'Classic creamy caramel dessert' },
    icon: <MdCookie size={80} />,
    fullDescription: {
      ar: 'كريم كراميل كلاسيكي. حلوى كريمية بنكهة الكراميل المناسبة للحلويات والكيك.',
      en: 'Classic creme caramel. Creamy dessert with caramel flavor, perfect for sweets and cakes.',
    },
    ingredients: {
      ar: ['سكر كراميل', 'كريمة', 'حليب', 'بيض', 'فانيلا'],
      en: ['Caramel sugar', 'Cream', 'Milk', 'Egg', 'Vanilla'],
    },
    images: [`${ASSETS}/creme caramel.png`],
  },
  {
    id: 6,
    name: { ar: 'بودرة الكاسترد', en: 'Custard Powder' },
    description: { ar: 'بودرة كاسترد لتحضير الكريمة والحلويات', en: 'Custard powder for cream and desserts' },
    icon: <MdCookie size={80} />,
    fullDescription: {
      ar: 'بودرة كاسترد سريعة التحضير للحلويات والكريمة والصلصات. قوام ناعم ولذيذ.',
      en: 'Quick custard powder for desserts, cream, and sauces. Smooth, delicious texture.',
    },
    ingredients: {
      ar: ['نشا الذرة', 'سكر', 'فانيلا', 'ملونات طبيعية'],
      en: ['Corn starch', 'Sugar', 'Vanilla', 'Natural colors'],
    },
    images: [`${ASSETS}/custard powder.png`, `${ASSETS}/custard powder2.png`],
  },
  {
    id: 7,
    name: { ar: 'جيلي (موز، كرز)', en: 'Jelly (Banana, Cherry)' },
    description: { ar: 'جيلي بنكهة الموز والكرز', en: 'Jelly in banana and cherry flavors' },
    icon: <MdIcecream size={80} />,
    fullDescription: {
      ar: 'جيلي جاهز بنكهتين: موز وكرز. مثالي للحلويات والوجبات الخفيفة والعصائر.',
      en: 'Ready jelly in banana and cherry flavors. Perfect for desserts, snacks, and drinks.',
    },
    ingredients: {
      ar: ['سكر', 'جيلاتين', 'نكهة موز / كرز', 'ملونات'],
      en: ['Sugar', 'Gelatin', 'Banana / Cherry flavor', 'Colors'],
    },
    images: [`${ASSETS}/jelly banana.png`, `${ASSETS}/jelly kiraz.png`],
  },
];

export default function Products() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();

  const closeModal = () => setSelectedProduct(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    if (selectedProduct) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [selectedProduct]);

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
            <button
              type="button"
              key={product.id}
              className={`${styles.productCard} ${isVisible ? styles.visible : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedProduct(product)}
            >
              <div className={styles.productIcon}>{product.icon}</div>
              <h3 className={styles.productName}>{product.name[language]}</h3>
              <p className={styles.productDesc}>{product.description[language]}</p>
              <div className={styles.productBadge}>
                <span>{language === 'ar' ? 'منتج احترافي' : 'Professional Product'}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedProduct && (
        <div
          className={styles.modalOverlay}
          onClick={(e) => e.target === e.currentTarget && closeModal()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className={styles.modal} ref={modalRef} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.modalClose}
              onClick={closeModal}
              aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
            >
              <MdClose size={28} />
            </button>
            <h2 id="modal-title" className={styles.modalTitle}>
              {selectedProduct.name[language]}
            </h2>

            <div className={styles.modalImages}>
              {selectedProduct.images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${selectedProduct.name[language]} ${i + 1}`}
                  className={styles.modalImage}
                />
              ))}
            </div>

            <div className={styles.modalDescription}>
              <p>{selectedProduct.fullDescription[language]}</p>
            </div>

            <div className={styles.modalIngredients}>
              <h3 className={styles.modalIngredientsTitle}>
                {language === 'ar' ? 'المكونات' : 'Ingredients'}
              </h3>
              <ul>
                {selectedProduct.ingredients[language].map((ing, i) => (
                  <li key={i}>{ing}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

