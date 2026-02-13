'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './Header.module.css';

const navLinks = [
  { id: 'about', labelAr: 'من نحن', labelEn: 'About' },
  { id: 'products', labelAr: 'المنتجات', labelEn: 'Products' },
  { id: 'vision', labelAr: 'الرؤية', labelEn: 'Vision' },
  { id: 'clients', labelAr: 'عملاؤنا', labelEn: 'Clients' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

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
                <span className={styles.navLabelAr}>{link.labelAr}</span>
                <span className={styles.navLabelEn}>{link.labelEn}</span>
              </button>
            ))}
            
            <a href="#contact" className={styles.ctaButton} onClick={() => setIsMobileMenuOpen(false)}>
              <span className={styles.ctaAr}>اتصل بنا</span>
              <span className={styles.ctaEn}>Contact</span>
            </a>
          </nav>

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

