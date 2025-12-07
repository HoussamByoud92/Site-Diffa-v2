import Header from '@/components/sections/header';
import Hero from '@/components/sections/hero';
import ReservationBar from '@/components/sections/reservation-bar';
import WelcomeIntro from '@/components/sections/welcome-intro';
import PoolHero from '@/components/sections/pool-hero';
import RoomsSuites from '@/components/sections/rooms-suites';
import ExperiencesShowcase from '@/components/sections/experiences-showcase';
import TestimonialSection from '@/components/sections/testimonial';
import AmenitiesGrid from '@/components/sections/amenities-grid';
import PropertyPhotos from '@/components/sections/property-photos';
import Newsletter from '@/components/sections/newsletter';
import ContactForm from '@/components/contact-form';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="w-full overflow-x-hidden">
        <Hero />
        <ReservationBar />
        
        <WelcomeIntro />
        
        <PoolHero />
        
        <RoomsSuites />
        
        <ExperiencesShowcase />
        
        <TestimonialSection />
        
        <AmenitiesGrid />
        
        <PropertyPhotos />
        
        <section className="py-12 md:py-16 lg:py-20 px-4 md:px-8 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-foreground mb-3 md:mb-4 text-2xl md:text-3xl lg:text-4xl">Une Question ? Écrivez-nous</h2>
              <p className="text-muted text-body-lg max-w-2xl mx-auto px-4">
                Notre équipe est à votre écoute pour répondre à toutes vos questions et vous accompagner dans l'organisation de votre séjour.
              </p>
            </div>
            
            <ContactForm />
          </div>
        </section>
        
        <Newsletter />
      </main>
    </div>
  );
}