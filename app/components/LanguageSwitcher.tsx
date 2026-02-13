'use client';

import { useLanguage } from '../contexts/LanguageContext';
import styles from './LanguageSwitcher.module.css';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={styles.languageSwitcher}>
      <button
        className={`${styles.langButton} ${language === 'ar' ? styles.active : ''}`}
        onClick={() => setLanguage('ar')}
        aria-label="Switch to Arabic"
      >
        عربي
      </button>
      <button
        className={`${styles.langButton} ${language === 'en' ? styles.active : ''}`}
        onClick={() => setLanguage('en')}
        aria-label="Switch to English"
      >
        EN
      </button>
    </div>
  );
}

