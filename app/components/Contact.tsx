'use client';

import { useEffect, useRef, useState } from 'react';
import { MdLocationOn, MdPhone, MdEmail, MdSend } from 'react-icons/md';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Contact.module.css';

const LOCATION_ADDRESS = {
  ar: 'إسطنبول، تركيا',
  en: 'Istanbul, Turkey',
};

const MAP_LINK = 'https://maps.google.com/?q=Istanbul,Turkey';

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('sending');
    // Replace with your API route or form service (e.g. Formspree, Resend)
    await new Promise((r) => setTimeout(r, 800));
    setFormStatus('success');
  };

  return (
    <section id="contact" className={styles.contact} ref={sectionRef}>
      <div className="container">
        <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
          <h2 className={styles.sectionTitle}>
            {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
          </h2>
          <p className={styles.subtitle}>
            {language === 'ar'
              ? 'نحن هنا للإجابة على استفساراتك وطلب عروض الأسعار'
              : 'We\'re here to answer your questions and quote requests'}
          </p>
        </div>

        <div className={`${styles.grid} ${isVisible ? styles.visible : ''}`}>
          {/* Location & Contact Info */}
          <div className={styles.infoColumn}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>
                {language === 'ar' ? 'الموقع' : 'Location'}
              </h3>
              <a
                href={MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.locationLink}
              >
                <MdLocationOn className={styles.icon} size={28} />
                <span>{LOCATION_ADDRESS[language]}</span>
              </a>
            </div>

            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>
                {language === 'ar' ? 'معلومات الاتصال' : 'Contact Information'}
              </h3>
              <div className={styles.contactList}>
                <a href="tel:+90XXXXXXXXXX" className={styles.contactRow}>
                  <MdPhone className={styles.icon} size={22} />
                  <span>+90 XXX XXX XX XX</span>
                </a>
                <a href="mailto:info@zagida.com" className={styles.contactRow}>
                  <MdEmail className={styles.icon} size={22} />
                  <span>info@zagida.com</span>
                </a>
                <div className={styles.contactRow}>
                  <MdLocationOn className={styles.icon} size={22} />
                  <span>{LOCATION_ADDRESS[language]}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Email Form */}
          <div className={styles.formColumn}>
            <div className={styles.formCard}>
              <h3 className={styles.formTitle}>
                {language === 'ar' ? 'أرسل لنا رسالة' : 'Send us a message'}
              </h3>
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formRow}>
                  <input
                    type="text"
                    name="name"
                    placeholder={language === 'ar' ? 'الاسم' : 'Name'}
                    required
                    className={styles.input}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder={language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    required
                    className={styles.input}
                  />
                </div>
                <input
                  type="text"
                  name="subject"
                  placeholder={language === 'ar' ? 'الموضوع' : 'Subject'}
                  className={styles.input}
                />
                <textarea
                  name="message"
                  placeholder={language === 'ar' ? 'الرسالة' : 'Message'}
                  required
                  rows={5}
                  className={styles.textarea}
                />
                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className={styles.submitBtn}
                >
                  {formStatus === 'sending' ? (
                    language === 'ar' ? 'جاري الإرسال...' : 'Sending...'
                  ) : (
                    <>
                      <MdSend size={20} />
                      {language === 'ar' ? 'إرسال' : 'Send'}
                    </>
                  )}
                </button>
                {formStatus === 'success' && (
                  <p className={styles.successMsg}>
                    {language === 'ar' ? 'تم إرسال رسالتك بنجاح.' : 'Your message was sent successfully.'}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
