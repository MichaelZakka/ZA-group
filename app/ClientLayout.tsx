'use client';

import { useEffect } from 'react';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

function LanguageHandler({ children }: { children: React.ReactNode }) {
  const { language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  return <>{children}</>;
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <LanguageHandler>{children}</LanguageHandler>
    </LanguageProvider>
  );
}

