import { Link } from "wouter";
import PageHero from "@/components/PageHero";
import PublicPageLayout from "@/components/PublicPageLayout";
import SEOHead from "./SEOHead";
import { FROZEN_FOOD_LINKTREE } from "@/lib/siteContent";
import { useSiteLanguage } from "@/lib/language";
import { usePagePhotos, type PagePhotoKey } from "@/lib/page-photos";

const SERVICES: readonly {
  href: string;
  photo: PagePhotoKey;
  name: [string, string];
  description: [string, string];
}[] = [
  {
    href: "/reservasi",
    photo: "page.reservasi",
    name: ["Reservasi meja", "Table reservation"],
    description: ["Meja reguler atau VIP room di Cikarang dan Bintaro.", "Regular tables or VIP rooms in Cikarang and Bintaro."],
  },
  {
    href: "/services/outlet",
    photo: "page.outlet",
    name: ["Lokasi outlet", "Outlets"],
    description: ["Alamat, jam buka, dan foto suasana kedua cabang.", "Address, opening hours, and photos of both outlets."],
  },
  {
    href: "/services/delivery",
    photo: "service.home-delivery",
    name: ["Delivery", "Delivery"],
    description: ["Nasi Padang diantar ke rumah atau kantor.", "Padang dishes delivered to your home or office."],
  },
  {
    href: "/catering",
    photo: "page.catering",
    name: ["Katering", "Catering"],
    description: ["Nasi box, buffet, dan stall untuk acara Anda.", "Mealboxes, buffets, and food stalls for your event."],
  },
  {
    href: "/kemitraan",
    photo: "page.kemitraan",
    name: ["Kemitraan", "Partnership"],
    description: ["Kerja sama acara, tenant, dan kebutuhan kantor.", "Events, tenancy, and office meal partnerships."],
  },
  {
    href: FROZEN_FOOD_LINKTREE,
    photo: "page.delivery",
    name: ["Rendang kiloan", "Rendang by the kilo"],
    description: ["Rendang kemasan untuk dibawa pulang atau dikirim.", "Packaged rendang to take home or have delivered."],
  },
];

export default function UniPage() {
  const { lang } = useSiteLanguage();
  const photoFor = usePagePhotos();
  const i = lang === "ID" ? 0 : 1;

  return (
    <PublicPageLayout>
      <SEOHead pageKey="services" />
      <PageHero
        photo="page.layanan"
        title={lang === "ID" ? "Layanan kami" : "Our services"}
        subtitle={
          lang === "ID"
            ? "Pilih yang Anda butuhkan: reservasi meja, delivery, katering, sampai kemitraan."
            : "Choose what you need: table reservations, delivery, catering, or a partnership."
        }
      />
      <div className="page-body">
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const content = (
              <>
                <img src={photoFor(service.photo)} alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <h2 className="mt-4 font-serif text-2xl text-brand underline-offset-4 group-hover:underline">
                  {service.name[i]}
                </h2>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{service.description[i]}</p>
              </>
            );
            return (
              <li key={service.href}>
                {service.href.startsWith("http") ? (
                  <a href={service.href} target="_blank" rel="noopener noreferrer" className="group block">
                    {content}
                  </a>
                ) : (
                  <Link href={service.href} className="group block">
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </PublicPageLayout>
  );
}
