"use client";

import { useTranslations } from '@/lib/i18n/hooks';
import { useEffect, useRef, useState } from 'react';

const WelcomeIntro = () => {
  const t = useTranslations();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);
  
  return (
    <section 
      ref={sectionRef}
      className="relative bg-background py-20 px-6 text-center md:py-28 md:px-8 overflow-hidden"
    >
      <div className={`mx-auto max-w-[900px] relative z-10 scroll-fade ${isVisible ? 'visible' : ''}`}>
        <div className="glass p-8 md:p-12 lg:p-16 backdrop-blur-sm">
          <h6 className="font-display mb-6 text-xs font-bold uppercase tracking-[2px] text-primary">
            {t('welcome.subtitle')}
          </h6>
          <h2 className="font-display mb-8 text-[36px] font-semibold leading-[1.3] text-foreground md:text-[42px] text-gradient">
            {t('welcome.title')}
          </h2>
          <p className="font-body text-base leading-[1.8] text-muted md:text-lg">
            {t('welcome.description')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default WelcomeIntro;