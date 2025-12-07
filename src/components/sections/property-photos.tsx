"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from '@/lib/i18n/hooks';

const PropertyPhotos = () => {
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
    <section ref={sectionRef} className="bg-gradient-to-b from-white to-gray-50 py-20 px-8 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 scroll-fade ${isVisible ? 'visible' : ''}`}>
          <div className="glass rounded-[1.5rem] p-3 card-hover group">
            <div className="relative aspect-[4/3] rounded-[1rem] overflow-hidden">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9954d743-8735-4b3b-868c-4bb1cfd3cbf8-palaisriadberbere-com/assets/images/le-riad-berbere-16.jpg"
                alt="Outdoor garden view with a bench and pool at Diffa Tours"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>
          <div className="glass rounded-[1.5rem] p-3 card-hover group">
            <div className="relative aspect-[4/3] rounded-[1rem] overflow-hidden">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9954d743-8735-4b3b-868c-4bb1cfd3cbf8-palaisriadberbere-com/assets/images/467974431_18010777751650637_8490939350574355602_n--14.jpg"
                alt="Interior of a spa with arches and a red carpet at Diffa Tours"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>
        </div>
        <div className={`text-center pt-14 scroll-fade ${isVisible ? 'visible' : ''}`} style={{ animationDelay: '0.3s' }}>
          <div className="glass rounded-[2rem] p-8 max-w-3xl mx-auto">
            <p className="font-script italic text-[22px] text-gradient leading-tight">
              {t('propertyPhotos.quote')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertyPhotos;