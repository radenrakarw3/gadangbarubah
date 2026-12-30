import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Clock, Phone, ArrowLeft, Store, ChevronLeft, ChevronRight, Crown } from 'lucide-react';
import PageHero from "@/components/PageHero";
import PublicPageLayout from "@/components/PublicPageLayout";
import SectionHeading from "@/components/SectionHeading";
import SEOHead from '../SEOHead';
import { contactByKey } from '@/lib/siteContent';
import { useSiteText } from '@/lib/siteText';
import type { SiteTextKey } from '@shared/site-text-registry';
import { useState, useEffect, useRef, useMemo } from 'react';

// Import restaurant photos
import exteriorImage from '@assets/DSC07220_1758567803910.jpg';
import interiorMain from '@assets/DSC03165_1758567860370.jpg';
import vipRoom from '@assets/DSC03147_1758567860387.jpg';
import customersEating from '@assets/DSC05515_1758567860387.jpg';
import waiterService from '@assets/DSC04478_1758567860387.jpg';
import menuDisplay from '@assets/DSC03155_1758567860387.jpg';
import familyDining from '@assets/DSC03214_1758567860387.jpg';
import elegantDining from '@assets/DSC03262_1758567860387.jpg';
import boothSeating from '@assets/DSC03081_1758567885552.jpg';
import streetView from '@assets/DSC03078_1758567885565.jpg';
import buffetArea from '@assets/DSC03388_1758567885565.jpg';

const ATMOSPHERE_SOURCES = [
  exteriorImage,
  interiorMain,
  vipRoom,
  customersEating,
  waiterService,
  menuDisplay,
  familyDining,
  elegantDining,
  boothSeating,
  streetView,
  buffetArea,
] as const;

export default function OutletPage() {
  const [, navigate] = useLocation();
  const { t } = useSiteText();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoSliding, setIsAutoSliding] = useState(true);
  const resumeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const atmosphereImages = useMemo(
    () =>
      ATMOSPHERE_SOURCES.map((src, index) => {
        const n = index + 1;
        return {
          src,
          title: t(`outlet.atmosphere.${n}.title` as SiteTextKey),
          description: t(`outlet.atmosphere.${n}.description` as SiteTextKey),
        };
      }),
    [t],
  );

  const pauseAndResume = () => {
    setIsAutoSliding(false);
    // Clear existing timeout
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current);
    }
    // Set new timeout to resume
    resumeTimeoutRef.current = setTimeout(() => setIsAutoSliding(true), 10000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % atmosphereImages.length);
    pauseAndResume();
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + atmosphereImages.length) % atmosphereImages.length);
    pauseAndResume();
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    pauseAndResume();
  };

  // Auto-slide every 5 seconds when enabled
  useEffect(() => {
    if (!isAutoSliding) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % atmosphereImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [atmosphereImages.length, isAutoSliding]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, []);

  // Preload next and previous images
  useEffect(() => {
    const preloadImages = () => {
      const nextIndex = (currentSlide + 1) % atmosphereImages.length;
      const prevIndex = (currentSlide - 1 + atmosphereImages.length) % atmosphereImages.length;
      
      [nextIndex, prevIndex].forEach(index => {
        const img = new Image();
        img.src = atmosphereImages[index].src;
      });
    };
    
    preloadImages();
  }, [currentSlide, atmosphereImages]);

  const locations = [
    {
      name: t("outlet.location.1.name"),
      address: t("outlet.location.1.address"),
      contact: contactByKey("cikarang"),
      hours: t("outlet.location.1.hours"),
      icon: Store,
      type: t("outlet.location.1.type"),
      description: t("outlet.location.1.description"),
      googleMaps: "https://maps.app.goo.gl/jP1JMKQZBU9AXSLz5",
    },
    {
      name: t("outlet.location.2.name"),
      address: t("outlet.location.2.address"),
      contact: contactByKey("bintaro"),
      hours: t("outlet.location.2.hours"),
      icon: Store,
      type: t("outlet.location.2.type"),
      description: t("outlet.location.2.description"),
      googleMaps: "https://maps.google.com/?q=Jl.+Menteng+Raya+No.28+Blok+FG+Jurang+Mangu+Barat",
    },
  ];

  return (
    <PublicPageLayout>
      <SEOHead pageKey="outlet" />
      <PageHero title={t("outlet.hero.title")} subtitle={t("outlet.hero.subtitle")} />

      <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Location Info */}
          <div className="mb-16 grid gap-6 lg:grid-cols-2">
            {locations.map((location, index) => {
                            return (
                <Card 
                  key={index} 
                  className="border-border/60"
                >
                  <CardContent className="p-6 sm:p-7">
                    <div className="flex items-start space-x-6">
                      <div className="flex-1 min-w-0">
                        <div className="mb-4">
                          <h3 className="font-serif text-2xl font-semibold text-brand mb-1">
                            {location.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-3">{location.type}</p>
                          <p className="text-base text-muted-foreground leading-relaxed mb-6">
                            {location.description}
                          </p>
                        </div>
                        
                        <div className="space-y-3 mb-6">
                          <div className="flex items-start space-x-3">
                            <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                            <p className="text-sm text-muted-foreground">{location.address}</p>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                            <p className="text-sm text-muted-foreground">
                              {location.contact.name} — {location.contact.display}
                            </p>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <Clock className="h-4 w-4 text-primary flex-shrink-0" />
                            <p className="text-sm text-muted-foreground">
                              {t("outlet.location.hoursLabel")} {location.hours}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-3">
                          <Button 
                            className="bg-primary hover:bg-primary/90 transition-all duration-300 px-6"
                            onClick={() => {
                              const message = encodeURIComponent(t("outlet.location.reserveMessage"));
                              const whatsAppUrl = `https://api.whatsapp.com/send?phone=${location.contact.whatsapp}&text=${message}`;
                              window.open(whatsAppUrl, '_blank', 'noopener,noreferrer');
                            }}
                            data-testid={`button-reservation-${index}`}
                          >
                            {t("outlet.location.reserveButton")}
                          </Button>
                          <Button 
                            variant="outline"
                            className="border-primary/30 hover:border-primary/50 px-6"
                            onClick={() => window.open(location.googleMaps, '_blank', 'noopener,noreferrer')}
                            data-testid={`button-maps-${index}`}
                          >
                            <MapPin className="h-4 w-4 mr-2" />
                            {t("outlet.location.mapsButton")}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Atmosphere Slideshow */}
          <div className="mb-16">
            <SectionHeading title={t("outlet.atmosphere.title")} subtitle={t("outlet.atmosphere.subtitle")} />
            
            <div className="relative max-w-4xl mx-auto">
              <div className="relative aspect-square overflow-hidden rounded-xl sm:aspect-[16/10]">
                <img
                  src={atmosphereImages[currentSlide].src}
                  alt={atmosphereImages[currentSlide].title}
                  className="w-full h-full object-cover transition-all duration-500"
                  loading={currentSlide === 0 ? "eager" : "lazy"}
                  fetchPriority={currentSlide === 0 ? "high" : "low"}
                  decoding="async"
                  width="768"
                  height="768"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                  <h3 className="text-white text-2xl font-serif font-medium mb-2">
                    {atmosphereImages[currentSlide].title}
                  </h3>
                  <p className="text-white/90 text-base leading-relaxed">
                    {atmosphereImages[currentSlide].description}
                  </p>
                </div>
              </div>
              
              {/* Navigation Buttons */}
              <div className="absolute left-3 top-[calc(50%-1.375rem)] z-10">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevSlide}
                  className="h-11 w-11 bg-white text-brand"
                data-testid="button-prev-slide"
                aria-label="Foto sebelumnya"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              </div>
              <div className="absolute right-3 top-[calc(50%-1.375rem)] z-10">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextSlide}
                  className="h-11 w-11 bg-white text-brand"
                data-testid="button-next-slide"
                aria-label="Foto selanjutnya"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              </div>
              
              {/* Slide Indicators */}
              <div className="mt-5 flex justify-center gap-2">
                {atmosphereImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide 
                        ? 'bg-primary w-8' 
                        : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                    }`}
                    data-testid={`indicator-${index}`}
                    aria-label={`Pergi ke foto ${index + 1}`}
                    aria-current={index === currentSlide ? 'true' : 'false'}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* VIP Room Section */}
          <div className="mb-16">
            <Card className="border-border/60">
              <CardContent className="p-6 sm:p-10">
                <SectionHeading title={t("outlet.vip.title")} />
                
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <p className="whitespace-pre-line text-lg text-muted-foreground leading-relaxed">
                      {t("outlet.vip.description")}
                    </p>
                    
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                            <span className="text-primary font-semibold text-sm">{t("outlet.vip.capacityValue")}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">{t("outlet.vip.capacityLabel")}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Store className="h-4 w-4 text-primary" />
                          </div>
                          <span className="text-sm text-muted-foreground">{t("outlet.vip.privateArea")}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Phone className="h-4 w-4 text-primary" />
                          </div>
                          <span className="text-sm text-muted-foreground">{t("outlet.vip.personalService")}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Crown className="h-4 w-4 text-primary" />
                          </div>
                          <span className="text-sm text-muted-foreground">{t("outlet.vip.specialMenu")}</span>
                        </div>
                      </div>
                    </div>
                    
                    <Button 
                      size="lg" 
                      className="bg-primary hover:bg-primary/90 px-8"
                      onClick={() => {
                        const message = encodeURIComponent(t("outlet.vip.message"));
                        const whatsAppUrl = `https://api.whatsapp.com/send?phone=${contactByKey("cikarang").whatsapp}&text=${message}`;
                        window.open(whatsAppUrl, '_blank', 'noopener,noreferrer');
                      }}
                      data-testid="button-vip-reservation"
                    >
                      {t("outlet.vip.button")}
                    </Button>
                  </div>
                  
                  <div className="relative">
                    <img
                      src={vipRoom}
                      alt="VIP Private Room"
                      className="w-full h-80 object-cover rounded-xl shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-xl"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </PublicPageLayout>
  );
}