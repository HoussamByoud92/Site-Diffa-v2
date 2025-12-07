"use client";

import Image from "next/image";
import { useTranslations, useLocale } from '@/lib/i18n/hooks';
import { Plane, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const Hero = () => {
  const t = useTranslations();
  const locale = useLocale();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showVideoModal, setShowVideoModal] = useState(false);
  
  const heroImages = [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/9954d743-8735-4b3b-868c-4bb1cfd3cbf8/generated_images/stunning-wide-panoramic-view-of-moroccan-948b1144-20251123184351.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/9954d743-8735-4b3b-868c-4bb1cfd3cbf8/generated_images/breathtaking-moroccan-travel-scene-showi-74294209-20251123184351.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/9954d743-8735-4b3b-868c-4bb1cfd3cbf8/generated_images/atlas-mountains-morocco-travel-dramatic--8a07ba08-20251124020921.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/9954d743-8735-4b3b-868c-4bb1cfd3cbf8/generated_images/moroccan-sahara-desert-adventure-off-roa-54eb8f40-20251124020921.jpg"
  ];

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <>
      <section className="relative flex items-center justify-center min-h-screen h-screen w-full text-white overflow-hidden">
        {/* Background Images - Responsive sizing */}
        <div className="absolute inset-0 w-full h-full">
          {heroImages.map((image, index) => (
            <div key={image} className="absolute inset-0 w-full h-full">
              <Image
                src={image}
                alt={`${t('hero.title')} - ${index + 1}`}
                fill
                sizes="100vw"
                style={{ objectFit: "cover" }}
                quality={100}
                priority={index === 0}
                className={`transition-opacity duration-1000 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>
          ))}
        </div>

        {/* Dark Overlay - 75% */}
        <div className="absolute inset-0 bg-black/75 z-10" />

        {/* Floating plane animation - Hidden on mobile */}
        <div className="absolute top-1/4 right-1/4 z-20 animate-float opacity-20 hidden lg:block">
          <Plane className="w-16 h-16 xl:w-24 xl:h-24 text-white" strokeWidth={1} />
        </div>

        <div className="relative z-20 text-center px-4 sm:px-6 md:px-8 max-w-7xl mx-auto w-full">
          <div 
            className="p-6 sm:p-8 md:p-10 lg:p-12 xl:p-16 animate-scaleIn rounded-[20px] mx-auto max-w-5xl"
            style={{
              background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02))',
              backdropFilter: 'blur(8px) saturate(110%)',
              WebkitBackdropFilter: 'blur(8px) saturate(110%)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '0 4px 12px rgba(2, 8, 23, 0.4), 0 0 20px rgba(0, 0, 0, 0.02) inset'
            }}
          >
            <h1
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight font-bold mb-4 sm:mb-5 md:mb-6 text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t('hero.title')}
            </h1>
            <p className="font-secondary italic text-white text-base sm:text-lg md:text-xl lg:text-2xl font-normal mt-4 sm:mt-5 md:mt-6 mb-6 sm:mb-7 md:mb-8 px-2">
              {t('hero.subtitle')}
            </p>
            
            {/* Pill-shaped CTA buttons - Stack on mobile, row on larger screens */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-7 md:mt-8">
              <a 
                href={`/${locale}/nos-excursions`} 
                className="btn btn-primary text-sm sm:text-base w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full"
              >
                {t('reservation.bookNow')}
              </a>
              <button 
                onClick={() => setShowVideoModal(true)}
                className="btn btn-glass text-sm sm:text-base w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full"
              >
                {t('common.discover')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal - Responsive */}
      {showVideoModal && (
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/90"
          onClick={() => setShowVideoModal(false)}
        >
          <div 
            className="relative w-full max-w-5xl aspect-video bg-black rounded-[20px] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button - Responsive sizing */}
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-2 right-2 sm:top-3 sm:right-3 md:top-4 md:right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors"
              aria-label="Close video"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </button>
            
            {/* Vimeo Embed */}
            <iframe
              src="https://player.vimeo.com/video/1143690409?autoplay=1&title=0&byline=0&portrait=0"
              className="absolute inset-0 w-full h-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Diffa Tours Video"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Hero;