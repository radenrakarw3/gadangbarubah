import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { trackContactMethod, trackServiceView } from '@/lib/analytics';
import { Store, Truck, Handshake, Crown, UtensilsCrossed, ArrowRight, ArrowLeft, ShoppingBag } from 'lucide-react';
import PageHero from "@/components/PageHero";
import PublicPageLayout from "@/components/PublicPageLayout";
import SEOHead from './SEOHead';
import { useSiteLanguage } from '@/lib/language';
import { COMPANY, FROZEN_FOOD_LINKTREE } from '@/lib/siteContent';
import restaurantBgImage from '@assets/DSC03165_1758566711557.jpg';
import rendangKiloanImage from '@assets/DSC02799_1758569186868.jpg';

const services = [
  {
    id: 'outlet',
    name: 'Outlet Location',
    icon: Store,
    description: 'Kunjungi 2 cabang kami di Pollux Mall Cikarang dan Bintaro (Jurang Mangu Barat) dengan suasana berkelas, VIP room, dan pengalaman kuliner Minang autentik.',
    path: '/services/outlet'
  },
  {
    id: 'delivery',
    name: 'Delivery Service',
    icon: Truck,
    description: 'Nikmati kelezatan nasi padang, rendang, dan gulai berkualitas restoran langsung di rumah Anda dengan layanan antar yang menjaga cita rasa autentik.',
    path: '/services/delivery'
  },
  {
    id: 'partnership',
    name: 'Business Partnership',
    icon: Handshake,
    description: 'Kemitraan B2B — buffet acara, mealbox, snacks, dan sewa venue bersama Gadang Barubah.',
    path: '/kemitraan'
  },
  {
    id: 'reservasi',
    name: 'Reservasi Meja',
    icon: Crown,
    description: 'Pesan meja reguler atau VIP room — konfirmasi cepat via WhatsApp.',
    path: '/reservasi'
  },
  {
    id: 'catering',
    name: 'Event Catering',
    icon: UtensilsCrossed,
    description: 'Wujudkan acara istimewa Anda dengan layanan katering nasi padang dan masakan Minang yang menciptakan momen tak terlupakan.',
    path: '/services/catering'
  }
];

export default function UniPage() {
  const [, navigate] = useLocation();
  const { lang } = useSiteLanguage();

  const handleServiceClick = (service: typeof services[0]) => {
    // Services that redirect to WhatsApp
    const whatsAppServices = ['delivery', 'catering'];
    const whatsAppNumber = service.id === 'catering' ? COMPANY.cateringWhatsapp : COMPANY.whatsapp;
    
    if (whatsAppServices.includes(service.id)) {
      // Track WhatsApp contact method usage
      trackContactMethod('whatsapp', 'services_hub', {
        service_type: service.id as any,
        restaurant_action: service.id === 'delivery' ? 'delivery' : 'whatsapp',
        outlet_name: 'Gadang Barubah',
        event_label: `whatsapp_${service.id}`
      });
      
      const message = encodeURIComponent(`Halo, saya tertarik dengan layanan ${service.name} dari Gadang Barubah. Mohon informasi lebih lanjut.`);
      const whatsAppUrl = `https://api.whatsapp.com/send?phone=${whatsAppNumber}&text=${message}`;
      window.open(whatsAppUrl, '_blank');
    } else {
      // Track service page navigation
      trackServiceView(service.id === 'reservasi' ? 'reservation' : 'outlet', {
        event_label: `navigate_${service.id}`,
        custom_parameter_1: 'services_hub_navigation'
      });
      
      // Navigate to individual pages for other services
      navigate(service.path);
    }
  };

  return (
    <PublicPageLayout>
      <SEOHead pageKey="services" />
      <PageHero
        image={restaurantBgImage}
        title={lang === "ID" ? "Layanan Kami" : "Our Services"}
        subtitle={
          lang === "ID"
            ? "Pilih yang Anda butuhkan: reservasi meja, delivery, katering, sampai kemitraan."
            : "Choose what you need: table reservations, delivery, catering, or a partnership."
        }
      />

      <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          {/* Services Grid */}
          <div className="mb-16">
            <div className="grid gap-4 md:grid-cols-2">
            {services.map((service) => {
              const IconComponent = service.icon;
              
              return (
                <Card 
                  key={service.id} 
                  className="group cursor-pointer border-border/60 transition-colors hover:border-brand"
                  onClick={() => handleServiceClick(service)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <IconComponent className="mt-1 h-7 w-7 shrink-0 text-brand-orange" />
                      <div className="flex-1 min-w-0">
                        <h3 className="mb-2 font-serif text-2xl font-semibold text-brand">
                          {service.name}
                        </h3>
                        <p className="text-base text-muted-foreground leading-relaxed mb-4">
                          {service.description}
                        </p>
                        <div className="flex items-center text-primary font-medium text-sm">
                          <span>{lang === 'ID' ? 'Lihat Detail' : 'View Details'}</span>
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
            </div>
          </div>

          {/* Rendang Kiloan Promo */}
          <div className="mx-auto max-w-2xl">
            <Card className="overflow-hidden border-border/60">
              <CardContent className="p-0">
                <div className="flex items-center">
                  {/* Image Section - 1:1 ratio with responsive sizing */}
                  <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0">
                    <img 
                      src={rendangKiloanImage}
                      alt="Rendang Kiloan Gadang Barubah - packaging berkualitas dengan rendang segar"
                      className="w-full h-full object-cover object-bottom"
                      data-testid="img-rendang-kiloan"
                    />
                  </div>
                  
                  {/* Content Section */}
                  <div className="flex-1 p-4 sm:p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-1 sm:mb-2">
                          <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-2" />
                          <h3 className="font-serif text-base sm:text-lg font-medium text-foreground">
                            {lang === 'ID' ? 'Rendang Kiloan' : 'Bulk Rendang'}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-2 sm:mb-3">
                          {lang === 'ID'
                            ? 'Nikmati kelezatan rendang berkualitas dalam kemasan praktis untuk keluarga'
                            : 'Enjoy premium rendang in practical packaging for your family'}
                        </p>
                        <div className="text-xs text-primary/70 font-medium">
                          {lang === 'ID'
                            ? 'Rasa otentik • Kemasan berkualitas • Tahan lama'
                            : 'Authentic taste • Premium packaging • Long shelf life'}
                        </div>
                      </div>
                      
                      <Button 
                        size="sm"
                        className="ml-3 sm:ml-4 text-xs sm:text-sm"
                        asChild
                        data-testid="button-order-rendang"
                      >
                        <a
                          href={FROZEN_FOOD_LINKTREE}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {lang === 'ID' ? 'Order' : 'Order'}
                        </a>
                      </Button>
                    </div>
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