"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { useTranslations } from '@/lib/i18n/hooks';

const PoolHero = () => {
  const t = useTranslations();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCity, setSelectedCity] = useState("all");
  const sectionRef = useRef<HTMLElement>(null);
  
  const carouselImages = [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/9954d743-8735-4b3b-868c-4bb1cfd3cbf8/generated_images/beautiful-coastal-view-of-agadir-or-tagh-2c659912-20251123184351.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/9954d743-8735-4b3b-868c-4bb1cfd3cbf8/generated_images/stunning-wide-panoramic-view-of-moroccan-948b1144-20251123184351.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/9954d743-8735-4b3b-868c-4bb1cfd3cbf8/generated_images/breathtaking-moroccan-travel-scene-showi-74294209-20251123184351.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/9954d743-8735-4b3b-868c-4bb1cfd3cbf8/generated_images/atlas-mountains-morocco-travel-dramatic--8a07ba08-20251124020921.jpg"
  ];

  const galleryImages = [
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9954d743-8735-4b3b-868c-4bb1cfd3cbf8-palaisriadberbere-com/assets/images/2-1-370x463-3.png",
      alt: "Hébergement de charme au Maroc",
      city: "agadir"
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9954d743-8735-4b3b-868c-4bb1cfd3cbf8-palaisriadberbere-com/assets/images/Design-sans-titre-68-370x463-4.png",
      alt: "Découverte de la gastronomie marocaine",
      city: "marrakech"
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9954d743-8735-4b3b-868c-4bb1cfd3cbf8-palaisriadberbere-com/assets/images/Design-sans-titre-70-370x463-5.png",
      alt: "Aventure en quad dans le désert",
      city: "taghazout"
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9954d743-8735-4b3b-868c-4bb1cfd3cbf8-palaisriadberbere-com/assets/images/8-370x463-6.png",
      alt: "Excursion à dos de chameau",
      city: "agadir"
    },
  ];

  const cities = [
    { id: "all", label: t('gallery.cities.all') || "All" },
    { id: "agadir", label: "Agadir" },
    { id: "taghazout", label: "Taghazout" },
    { id: "marrakech", label: "Marrakech" }
  ];

  const filteredImages = selectedCity === "all" 
    ? galleryImages 
    : galleryImages.filter(img => img.city === selectedCity);

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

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
    <section ref={sectionRef} className="bg-gradient-to-b from-white to-gray-50">
      {/* Slideshow Background with Gallery and Text Overlay */}
      <div className="relative w-full min-h-[600px] md:min-h-[800px]">
        {/* Background Carousel */}
        <div className="absolute inset-0 z-0">
          {carouselImages.map((image, index) => (
            <Image
              key={image}
              src={image}
              alt={`Découvrez les plages paradisiaques d'Agadir et Taghazout avec Diffa Tours - ${index + 1}`}
              fill
              sizes="100vw"
              className={`object-cover object-center transition-opacity duration-1000 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
              quality={80}
              loading="lazy"
            />
          ))}
          {/* Overlay for better content visibility */}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Gallery and Text Content Overlay */}
        <div className="relative z-10 py-16 lg:py-20">
          {/* Decorative background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 blur-3xl" />
          
          <div className="relative z-10 container mx-auto px-4">
            {/* Gallery Title */}
            <div className={`text-center mb-8 scroll-fade ${isVisible ? 'visible' : ''}`}>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
                {t('gallery.title') || 'Gallery'}
              </h2>
            </div>

            {/* City Filters - Sharp edges */}
            <div className={`flex flex-wrap justify-center gap-3 mb-12 scroll-fade ${isVisible ? 'visible' : ''}`} style={{ animationDelay: '0.1s' }}>
              {cities.map((city) => (
                <button
                  key={city.id}
                  onClick={() => setSelectedCity(city.id)}
                  className={`px-6 py-2 font-semibold text-sm transition-all duration-300 ${
                    selectedCity === city.id
                      ? 'bg-white text-primary shadow-lg scale-105'
                      : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-md'
                  }`}
                  style={{
                    backdropFilter: selectedCity !== city.id ? 'blur(8px) saturate(110%)' : 'none',
                    WebkitBackdropFilter: selectedCity !== city.id ? 'blur(8px) saturate(110%)' : 'none'
                  }}
                >
                  {city.label}
                </button>
              ))}
            </div>

            {/* Gallery Grid - 4 images in a row with sharp edges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 lg:px-0">
              {filteredImages.map((image, index) => (
                <div key={index} className={`scroll-fade ${isVisible ? 'visible' : ''}`} style={{ animationDelay: `${index * 0.1 + 0.2}s` }}>
                  <div className="relative w-full aspect-square overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className={`text-center mt-12 px-4 scroll-fade ${isVisible ? 'visible' : ''}`} style={{ animationDelay: '0.6s' }}>
            <div className="p-6 max-w-2xl mx-auto" style={{
              background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02))',
              backdropFilter: 'blur(8px) saturate(110%)',
              WebkitBackdropFilter: 'blur(8px) saturate(110%)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '0 4px 12px rgba(2, 8, 23, 0.4), 0 0 20px rgba(0, 0, 0, 0.02) inset'
            }}>
              <p className="font-script text-2xl italic text-white">
                {t('gallery.quote')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PoolHero;