"use client";

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  Car,
  Users,
  MapPin,
  Camera,
  Globe,
  Compass,
  Hotel,
  Headphones,
} from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { useTranslations } from '@/lib/i18n/hooks';

interface Amenity {
  icon: React.ComponentType<LucideProps>;
  labelKey: string;
}

const AmenitiesGrid = () => {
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
      { threshold: 0.1 }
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
  
  const amenities: Amenity[] = [
    { icon: Car, labelKey: 'amenities.transport' },
    { icon: Users, labelKey: 'amenities.guides' },
    { icon: MapPin, labelKey: 'amenities.circuits' },
    { icon: Camera, labelKey: 'amenities.visits' },
    { icon: Globe, labelKey: 'amenities.destinations' },
    { icon: Compass, labelKey: 'amenities.adventures' },
    { icon: Hotel, labelKey: 'amenities.hotels' },
    { icon: Headphones, labelKey: 'amenities.support' },
  ];

  return (
    <section ref={sectionRef} className="relative bg-background py-20 lg:py-24 overflow-hidden">
      <div className="container relative z-10">
        <div className={`text-center mb-12 scroll-fade ${isVisible ? 'visible' : ''}`}>
          <h6 className="text-xs font-bold uppercase tracking-[2px] font-display text-[#FFB73F]">
            {t('amenities.subtitle')}
          </h6>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {amenities.map((amenity, index) => {
            const IconComponent = amenity.icon;
            return (
              <div 
                key={index} 
                className={`glass p-8 card-hover group scroll-fade ${isVisible ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 glass-strong flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-[#FFB73F]" strokeWidth={2} />
                  </div>
                  <p className="text-base font-body text-[#2C2C2C] font-medium">
                    {t(amenity.labelKey)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesGrid;