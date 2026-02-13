'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import styles from './Header.module.css';

const navLinks = [
  { id: 'about', label: { ar: 'من نحن', en: 'About' } },
  { id: 'products', label: { ar: 'المنتجات', en: 'Products' } },
  { id: 'vision', label: { ar: 'الرؤية', en: 'Vision' } },
  { id: 'clients', label: { ar: 'عملاؤنا', en: 'Clients' } },
  { id: 'contact', label: { ar: 'تواصل معنا', en: 'Contact' } },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { language } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Find active section
      const sections = navLinks.map(link => link.id);
      for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const yOffset = -80;
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
        <div className={styles.headerContainer}>
          <div className={styles.logo} onClick={scrollToTop}>
            <Image
              src="/logo.png"
              alt="ZA Gıda Logo"
              width={120}
              height={60}
              className={styles.logoImage}
            />
          </div>

          <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`${styles.navLink} ${activeSection === link.id ? styles.active : ''}`}
              >
                {link.label[language]}
              </button>
            ))}
            
            <a href="#contact" className={styles.ctaButton} onClick={() => setIsMobileMenuOpen(false)}>
              {language === 'ar' ? 'اتصل بنا' : 'Contact'}
            </a>
          </nav>

          <div className={styles.headerActions}>
            <LanguageSwitcher />
            
            <button
              className={`${styles.mobileMenuToggle} ${isMobileMenuOpen ? styles.open : ''}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={styles.hamburger}></span>
              <span className={styles.hamburger}></span>
              <span className={styles.hamburger}></span>
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div 
          className={styles.overlay} 
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}

