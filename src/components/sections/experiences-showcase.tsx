'use client';

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from '@/lib/i18n/hooks';
import { ArrowRight, Calendar, MapPin, Users, Clock, Star } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import Link from 'next/link';

interface Excursion {
  id: string;
  name: string | { en?: string; fr?: string; es?: string; it?: string };
  section: string;
  images: string[];
  priceMAD: number;
  location: string | { en?: string; fr?: string; es?: string; it?: string };
  duration: string | { en?: string; fr?: string; es?: string; it?: string };
  groupSize: string;
  rating: number;
  description: string | { en?: string; fr?: string; es?: string; it?: string };
}

interface ExperienceCardProps {
  imgSrc: string;
  title: string;
  description: string;
  isMiddleCard: boolean;
  locale: string;
  index: number;
  onLearnMore: () => void;
  rating: number;
}

const ExperienceCard = ({ imgSrc, title, description, isMiddleCard, locale, index, onLearnMore, rating }: ExperienceCardProps) => {
  const imageHeightClass = isMiddleCard ? 'h-[466px]' : 'h-[373px]';
  const t = useTranslations();
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <div 
      ref={cardRef}
      className={`flex flex-col items-center md:items-start text-center md:text-left scroll-fade ${isVisible ? 'visible' : ''}`}
      style={{ animationDelay: `${index * 0.2}s` }}
    >
      <div className="glass p-3 w-full card-hover group rounded-[20px]">
        <div className={`relative w-full ${imageHeightClass} overflow-hidden rounded-[20px]`}>
          <Image
            src={imgSrc}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 373px" />
          {/* Rating Badge */}
          {rating > 0 && (
            <div className="absolute top-4 right-4 flex items-center gap-1 bg-primary/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <Star className="w-4 h-4 fill-white text-white" />
              <span className="text-white font-semibold text-sm">{rating.toFixed(1)}</span>
            </div>
          )}
        </div>
      </div>
      
      <h5 className="mt-8 text-xl text-white font-semibold font-display group-hover:text-gradient transition-all">
        {title}
      </h5>
      <p className="mt-4 text-sm text-white/90 leading-relaxed mb-4">
        {description}
      </p>
      <button 
        onClick={onLearnMore}
        className="inline-flex items-center gap-2 text-sm text-primary hover:text-[#e69d1a] transition-colors font-medium rounded-full px-4 py-2 hover:bg-primary/10"
      >
        {t('excursions.learnMore')}
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};

const ExperiencesShowcase = () => {
  const t = useTranslations();
  const locale = useLocale();
  const [selectedExperience, setSelectedExperience] = useState<number | null>(null);
  const [topExcursions, setTopExcursions] = useState<Excursion[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Helper function to get localized text
  const getLocalizedText = (text: string | { en?: string; fr?: string; es?: string; it?: string } | undefined, fallback: string = ''): string => {
    if (!text) return fallback;
    if (typeof text === 'string') return text;
    return text[locale as keyof typeof text] || text.fr || text.en || fallback;
  };

  useEffect(() => {
    const fetchTopExcursions = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/excursions');
        const result = await response.json();
        
        if (result.success && result.data) {
          const excursions = result.data;
          
          // Get highest rated excursion from each city
          const cities = ['marrakech', 'taghazout', 'agadir'];
          const topByCities = cities.map(city => {
            const cityExcursions = excursions.filter((exc: Excursion) => exc.section === city);
            if (cityExcursions.length === 0) return null;
            
            // Sort by rating descending and get the first one
            return cityExcursions.sort((a: Excursion, b: Excursion) => b.rating - a.rating)[0];
          }).filter(Boolean) as Excursion[];
          
          setTopExcursions(topByCities);
        }
      } catch (error) {
        console.error('Error fetching excursions:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTopExcursions();
  }, []);

  const experiencesData = topExcursions.map(exc => ({
    id: exc.id,
    imgSrc: exc.images[0] || "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/9954d743-8735-4b3b-868c-4bb1cfd3cbf8/generated_images/atlas-mountains-morocco-travel-dramatic--8a07ba08-20251124020921.jpg",
    title: getLocalizedText(exc.name, 'Excursion'),
    description: getLocalizedText(exc.description, '').substring(0, 150) + (getLocalizedText(exc.description, '').length > 150 ? '...' : ''),
    fullDescription: getLocalizedText(exc.description, ''),
    duration: getLocalizedText(exc.duration, '1 journée'),
    groupSize: exc.groupSize,
    location: getLocalizedText(exc.location, ''),
    rating: exc.rating,
    slug: exc.id
  }));

  const bgImage = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/9954d743-8735-4b3b-868c-4bb1cfd3cbf8/generated_images/breathtaking-moroccan-travel-scene-showi-74294209-20251123184351.jpg";

  const selectedExp = selectedExperience !== null ? experiencesData[selectedExperience] : null;

  return (
    <section
      className="relative bg-cover bg-center bg-fixed section-overlay"
      style={{ backgroundImage: `url('${bgImage}')` }}>

      <div className="relative z-10 mx-auto max-w-[1200px] px-8 py-20 lg:py-28">
        <div className="text-center mb-16 lg:mb-20 animate-fadeInDown">
          <h6 className="font-display text-xs font-bold uppercase tracking-[2px] text-primary">
            {t('experiences.subtitle')}
          </h6>
          <h2 className="mt-4 font-display text-[36px] md:text-[42px] leading-tight max-w-3xl mx-auto text-white">
            {t('experiences.title')}
          </h2>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : experiencesData.length === 0 ? (
          <div className="text-center text-white py-20">
            <p className="text-lg">{t('excursions.noExcursions') || 'Aucune excursion disponible pour le moment'}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
            {experiencesData.map((exp, index) =>
              <ExperienceCard
                key={exp.id}
                imgSrc={exp.imgSrc}
                title={exp.title}
                description={exp.description}
                isMiddleCard={index === 1}
                locale={locale}
                index={index}
                onLearnMore={() => setSelectedExperience(index)}
                rating={exp.rating}
              />
            )}
          </div>
        )}
      </div>

      {/* Excursion Details Modal */}
      <Dialog open={selectedExperience !== null} onOpenChange={(open) => !open && setSelectedExperience(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedExp && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-display text-foreground">
                  {selectedExp.title}
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Image */}
                <div className="relative w-full h-[300px] rounded-[20px] overflow-hidden">
                  <Image
                    src={selectedExp.imgSrc}
                    alt={selectedExp.title}
                    fill
                    className="object-cover"
                  />
                  {selectedExp.rating > 0 && (
                    <div className="absolute top-4 right-4 flex items-center gap-1 bg-primary/90 backdrop-blur-sm px-3 py-2 rounded-full">
                      <Star className="w-5 h-5 fill-white text-white" />
                      <span className="text-white font-semibold">{selectedExp.rating.toFixed(1)}</span>
                    </div>
                  )}
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-4 glass rounded-[20px]">
                    <Clock className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wider">Durée</p>
                      <p className="font-semibold text-foreground">{selectedExp.duration}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-4 glass rounded-[20px]">
                    <Users className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wider">Groupe</p>
                      <p className="font-semibold text-foreground">{selectedExp.groupSize}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-4 glass rounded-[20px]">
                    <MapPin className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wider">Lieu</p>
                      <p className="font-semibold text-foreground">{selectedExp.location}</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-foreground">Description</h4>
                  <p className="text-muted leading-relaxed">
                    {selectedExp.fullDescription}
                  </p>
                </div>
              </div>

              <DialogFooter className="flex-col sm:flex-row gap-3 mt-6">
                <button
                  onClick={() => setSelectedExperience(null)}
                  className="btn btn-outline w-full sm:w-auto"
                >
                  Fermer
                </button>
                <Link
                  href={`/${locale}/excursion/${selectedExp.slug}`}
                  className="btn btn-primary w-full sm:w-auto"
                >
                  <Calendar className="w-4 h-4" />
                  Voir détails
                </Link>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ExperiencesShowcase;