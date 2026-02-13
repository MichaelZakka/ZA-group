'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Footer.module.css';

const footerLinks = [
  { id: 1, href: '#about', label: { ar: 'من نحن', en: 'About' } },
  { id: 2, href: '#products', label: { ar: 'المنتجات', en: 'Products' } },
  { id: 3, href: '#vision', label: { ar: 'الرؤية والمهمة', en: 'Vision & Mission' } },
  { id: 4, href: '#clients', label: { ar: 'عملاؤنا', en: 'Clients' } },
  { id: 5, href: '#contact', label: { ar: 'تواصل معنا', en: 'Contact' } },
];

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer className={styles.footer} ref={footerRef}>
      <div className="container">
        <div className={`${styles.footerContent} ${isVisible ? styles.visible : ''}`}>
          {/* Logo and Company Info */}
          <div className={styles.footerSection}>
            <div className={styles.footerLogo}>
              <Image
                src="/logo.png"
                alt="ZA Gıda Logo"
                width={180}
                height={90}
                className={styles.logoImage}
              />
            </div>
            <p className={styles.footerDescription}>
              {language === 'ar'
                ? 'منذ عام 1998، نقدم منتجات غذائية عالية الجودة للأسواق المحلية والدولية'
                : 'Since 1998, delivering premium food products to local and international markets'
              }
            </p>
          </div>

          {/* Contact Info */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>
              {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
            </h3>
            <div className={styles.contactInfo}>
              <a href="tel:+90" className={styles.contactItem}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M2 3C2 2.5 2.5 2 3 2H7L9 6L7.5 7.5C8.5 9.5 10.5 11.5 12.5 12.5L14 11L18 13V17C18 17.5 17.5 18 17 18C9 18 2 11 2 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>+90 XXX XXX XX XX</span>
              </a>
              <a href="mailto:info@zagida.com" className={styles.contactItem}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M2 6L10 11L18 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <span>info@zagida.com</span>
              </a>
              <div className={styles.contactItem}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2C7 2 4 4.5 4 8C4 12 10 18 10 18C10 18 16 12 16 8C16 4.5 13 2 10 2Z" stroke="currentColor" strokeWidth="1.5"/>
                  <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                <span>İstanbul, Turkey</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>
              {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <nav className={styles.footerNav}>
              {footerLinks.map((link) => (
                <a key={link.id} href={link.href} className={styles.footerLink}>
                  {link.label[language]}
                </a>
              ))}
            </nav>
          </div>

          {/* Social Media */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>
              {language === 'ar' ? 'تابعنا' : 'Follow Us'}
            </h3>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 8H6V12H9V21H13V12H16L17 8H13V6.5C13 5.7 13.2 5.5 14 5.5H17V1H13.5C10.5 1 9 2.5 9 5.5V8Z"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 3C3.5 3 3 3.5 3 4V20C3 20.5 3.5 21 4 21H20C20.5 21 21 20.5 21 20V4C21 3.5 20.5 3 20 3H4ZM8 18H5V10H8V18ZM6.5 8.8C5.5 8.8 4.8 8 4.8 7C4.8 6 5.5 5.2 6.5 5.2C7.5 5.2 8.2 6 8.2 7C8.2 8 7.5 8.8 6.5 8.8ZM19 18H16V13.5C16 12.5 15.5 12 14.5 12C13.5 12 13 12.8 13 13.5V18H10V10H13V11.2C13.5 10.5 14.5 10 15.5 10C17.3 10 19 11.3 19 13.5V18Z"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="WhatsApp">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.5 14.4C17.2 14.3 15.9 13.7 15.7 13.6C15.4 13.5 15.3 13.5 15.1 13.7C14.9 14 14.5 14.6 14.3 14.7C14.2 14.9 14 14.9 13.8 14.8C12.4 14.1 11.4 13.5 10.4 11.9C10.2 11.6 10.6 11.6 10.9 10.9C11 10.7 10.9 10.6 10.9 10.5C10.9 10.4 10.5 9.2 10.3 8.7C10.1 8.2 9.9 8.3 9.7 8.3H9.2C9 8.3 8.7 8.4 8.5 8.6C8.2 8.9 7.6 9.5 7.6 10.7C7.6 11.9 8.5 13.1 8.6 13.2C8.7 13.4 10.5 16.1 13.2 17.2C15.1 17.9 15.7 18 16.4 17.9C16.9 17.8 17.9 17.3 18.1 16.7C18.4 16.1 18.4 15.6 18.3 15.5C18.2 15.4 18 15.3 17.5 14.4ZM12 2C6.5 2 2 6.5 2 12C2 13.8 2.5 15.5 3.4 17L2 22L7.2 20.6C8.7 21.4 10.3 21.9 12 21.9C17.5 21.9 22 17.4 22 11.9C22 6.5 17.5 2 12 2Z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`${styles.footerBottom} ${isVisible ? styles.visible : ''}`}>
          <p className={styles.copyright}>
            {language === 'ar'
              ? '© 2026 ZA Gıda. جميع الحقوق محفوظة'
              : '© 2026 ZA Gıda. All Rights Reserved'
            }
          </p>
          <div className={styles.yearBadge}>
            <span className={styles.years}>26+</span>
            <span className={styles.yearsText}>
              {language === 'ar' ? 'سنة من الخبرة' : 'Years of Experience'}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

