"use client";

import { Link } from "@/i18n/routing";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, Clock, Users, Star, ArrowRight, Calendar } from "lucide-react";
import { useTranslations, useLocale } from '@/lib/i18n/hooks';
import type { LucideIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';

type Feature = {
  icon: LucideIcon;
  text: string;
};

const RoomsSuites = () => {
  const locale = useLocale();
  const t = useTranslations();
  const [isVisible, setIsVisible] = useState(false);
  const [selectedTour, setSelectedTour] = useState<number | null>(null);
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
  
  const toursData = [
    {
      title: t('excursions.tours.ourika.title'),
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9954d743-8735-4b3b-868c-4bb1cfd3cbf8-palaisriadberbere-com/assets/images/2-1-1-8.avif",
      features: [
        { icon: MapPin, text: t('excursions.features.location') },
        { icon: Clock, text: t('excursions.features.fullDay') },
        { icon: Users, text: t('excursions.features.group') },
      ],
      description: t('excursions.tours.ourika.description')
    },
    {
      title: t('excursions.tours.quad.title'),
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9954d743-8735-4b3b-868c-4bb1cfd3cbf8-palaisriadberbere-com/assets/images/Design-sans-titre-70-370x463-5.png",
      features: [
        { icon: MapPin, text: t('excursions.features.agadir') },
        { icon: Clock, text: t('excursions.features.threeHours') },
        { icon: Star, text: t('excursions.features.popular') },
      ],
      description: t('excursions.tours.quad.description')
    },
    {
      title: t('excursions.tours.imperial.title'),
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9954d743-8735-4b3b-868c-4bb1cfd3cbf8-palaisriadberbere-com/assets/images/1-9.avif",
      features: [
        { icon: MapPin, text: t('excursions.features.multiCity') },
        { icon: Clock, text: t('excursions.features.sevenDays') },
        { icon: Users, text: t('excursions.features.private') },
      ],
      description: t('excursions.tours.imperial.description')
    }
  ];

  const selectedTourData = selectedTour !== null ? toursData[selectedTour] : null;

  return (
    <section ref={sectionRef} className="bg-background py-[110px]">
      <div className="container mx-auto max-w-[1200px] lg:px-[80px] px-5">
        <div className={`relative mb-16 scroll-fade ${isVisible ? 'visible' : ''}`}>
          <div className="text-center">
            <h6 className="text-[12px] font-bold uppercase tracking-[2px] text-[#FFB73F]">
              {t('excursions.subtitle')}
            </h6>
            <h3 className="font-display text-[36px] text-[#2C2C2C] mt-4 text-gradient">
              {t('excursions.title')}
            </h3>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {toursData.map((tour, index) => (
            <div 
              key={index} 
              className={`glass rounded-[1.5rem] overflow-hidden card-hover group scroll-fade ${isVisible ? 'visible' : ''}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="relative h-[280px] overflow-hidden">
                <Image
                  src={tour.image}
                  alt={tour.title}
                  fill
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              <div className="p-8 flex flex-col bg-white/80 backdrop-blur-sm">
                <h5 className="font-display text-[18px] font-semibold leading-[1.3] text-[#2C2C2C] mb-5 min-h-[48px]">
                  {tour.title}
                </h5>
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#5c5c5c] mb-5 border-b border-border pb-5">
                  {tour.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                       <feature.icon size={18} className="text-[#FFB73F]" />
                      <span>{feature.text}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-[#5c5c5c] leading-[1.5] mb-5 h-[105px] overflow-hidden">
                  {tour.description}
                </p>
                <button 
                  onClick={() => setSelectedTour(index)}
                  className="inline-flex items-center gap-2 text-sm text-primary hover:text-[#e69d1a] transition-colors font-medium rounded-full px-4 py-2 hover:bg-primary/10"
                >
                  {t('excursions.learnMore')}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center items-center gap-2 mt-16">
            <span className="w-2.5 h-2.5 bg-[#FFB73F] rounded-full cursor-pointer"></span>
            <span className="w-2.5 h-2.5 bg-[#d9d9d9] rounded-full cursor-pointer hover:bg-[#FFB73F]/80 transition-colors"></span>
            <span className="w-2.5 h-2.5 bg-[#d9d9d9] rounded-full cursor-pointer hover:bg-[#FFB73F]/80 transition-colors"></span>
            <span className="w-2.5 h-2.5 bg-[#d9d9d9] rounded-full cursor-pointer hover:bg-[#FFB73F]/80 transition-colors"></span>
        </div>

        <div className="flex justify-center mt-8">
          <Link
            href={`/${locale}/nos-excursions`}
            className="btn btn-primary text-[14px] px-[25px] py-[18px]"
          >
            {t('excursions.viewAll')}
          </Link>
        </div>

      </div>

      {/* Tour Details Modal */}
      <Dialog open={selectedTour !== null} onOpenChange={(open) => !open && setSelectedTour(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedTourData && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-display text-foreground">
                  {selectedTourData.title}
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Image */}
                <div className="relative w-full h-[300px] rounded-[20px] overflow-hidden">
                  <Image
                    src={selectedTourData.image}
                    alt={selectedTourData.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {selectedTourData.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 glass rounded-[20px]">
                      <feature.icon className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-semibold text-foreground">{feature.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-foreground">Description</h4>
                  <p className="text-muted leading-relaxed">
                    {selectedTourData.description}
                  </p>
                </div>
              </div>

              <DialogFooter className="flex-col sm:flex-row gap-3 mt-6">
                <button
                  onClick={() => setSelectedTour(null)}
                  className="btn btn-outline w-full sm:w-auto"
                >
                  Fermer
                </button>
                <Link
                  href={`/${locale}/reservation`}
                  className="btn btn-primary w-full sm:w-auto"
                >
                  <Calendar className="w-4 h-4" />
                  Réserver
                </Link>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default RoomsSuites;