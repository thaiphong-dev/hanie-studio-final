import { Button } from "@/components/common/button";
import { Button as MuiButton } from "@mui/material";
import ServicePreviewCard from "@/components/service-preview-card";
import TestimonialCard from "@/components/testimonial-card";
import { translations } from "@/lib/utils";
import { useStore } from "@/stores/useStore";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const { language } = useStore();

  const t = translations.home;

  return (
    <div className="flex flex-col min-h-full w-full bg-background text-foreground">
      {/* <SiteHeader /> */}

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[90vh] md:h-[70vh] flex items-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/main/hanieBanner.jpg"
              alt="Hanie Studio"
              fill
              className="object-cover object-center brightness-[0.5]"
              priority
            />
          </div>

          <div className="container-custom relative z-10">
            <div className="max-w-2xl">
              <h1 className="heading-xl text-white mb-6">
                {t.hero.title[language]}
              </h1>
              <p className="body-lg text-white/90 mb-8">
                {t.hero.subtitle[language]}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <MuiButton  variant="contained"
                     size="large"
                     className="transition-all hover:scale-105 cursor-pointer">
                  <Link href="/booking">{t.hero.bookButton[language]}</Link>
                </MuiButton>
                <MuiButton
                     variant="contained"
                     size="large"
                     className="transition-all hover:scale-105 cursor-pointer"
               
                >
                  <Link href="/services">{t.hero.exploreButton[language]}</Link>
                </MuiButton>
              </div>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-20">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="heading-lg mb-4 text-accent">
                {t.services.title[language]}
              </h2>
              <p className="body-base text-muted-foreground max-w-2xl mx-auto">
                {t.services.subtitle[language]}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {ServicePreviews.map((service, index) => (
                <ServicePreviewCard
                  key={index}
                  title={service.title}
                  description={service.description}
                  buttonTitle={service.buttonTitle}
                  link={service.imageLink}
                />
              ))}
            </div>
          </div>
        </section>

        {/* About Preview */}
        <section className="py-20 bg-secondary/50">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="aspect-square relative rounded-lg overflow-hidden">
                  <Image
                    src="/images/about-preview.jpg"
                    alt={t.about.title[language]}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 right-0 md:-right-6 bg-accent text-accent-foreground p-6 rounded-lg shadow-lg">
                  <p className="font-playfair text-2xl font-bold">
                    {t.about.since[language]}
                  </p>
                  <p className="text-sm">{t.about.subtitle[language]}</p>
                </div>
              </div>

              <div>
                <h2 className="heading-lg mb-6 text-accent">
                  {t.about.title[language]}
                </h2>
                <p className="body-base text-muted-foreground mb-6">
                  {t.about.description1[language]}
                </p>
                <p className="body-base text-muted-foreground mb-8">
                  {t.about.description2[language]}
                </p>
                <MuiButton
                  variant="outlined"
                  size="large"
                  className="transition-all hover:scale-105 cursor-pointer"
                >
                  <Link href="/about">{t.about.button[language]}</Link>
                </MuiButton>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="heading-lg mb-4 text-accent">
                {t.testimonials.title[language]}
              </h2>
              <p className="body-base text-muted-foreground max-w-2xl mx-auto">
                {t.testimonials.subtitle[language]}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={index}
                  comment={testimonial.comment}
                  shortName={testimonial.shortName}
                  name={testimonial.name}
                />
              ))}
            </div>

            <div className="text-center mt-10">
              <MuiButton
                variant="outlined"
                size="large"
                className="transition-all hover:scale-105 cursor-pointer"
              >
                <Link href="/testimonials">
                  {t.testimonials.button[language]}
                </Link>
              </MuiButton>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-accent/10">
          <div className="container-custom ">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="heading-lg mb-6 text-accent">
                {t.cta.title[language]}
              </h2>
              <p className="body-lg mb-8">{t.cta.description[language]}</p>
              <Button
                size="large"
                className="transition-all hover:scale-105 cursor-pointer"
              >
                <Link href="/booking">{t.cta.button[language]}</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

// For testimonials display
const testimonials = [
  {
    comment: {
      en: "The Anime Foxy lashes completely transformed my look! The technician was so precise and patient. I've never received so many compliments on my eyes before!",
      vi: "Mi Anime Foxy đã hoàn toàn thay đổi diện mạo của tôi! Kỹ thuật viên rất tỉ mỉ và kiên nhẫn. Tôi chưa bao giờ nhận được nhiều lời khen về đôi mắt của mình như vậy!",
    },

    name: {
      en: "Hao Nguyen",
      vi: "Hao Nguyen",
    },
    shortName: {
      en: "HN",
      vi: "HN",
    },
  },
  {
    comment: {
      en: "I'm obsessed with my gel nail extensions! The design is exactly what I wanted and they've lasted for weeks without any issues. Hanie Studio is now my go-to salon.",
      vi: "Tôi rất thích móng gel của mình! Thiết kế đúng như những gì tôi muốn và chúng đã kéo dài trong nhiều tuần mà không có vấn đề gì. Hanie Studio giờ đây là salon yêu thích của tôi.",
    },
    name: {
      en: "Mai Tran",
      vi: "Mai Tran",
    },
    shortName: {
      en: "MT",
      vi: "MT",
    },
  },
  {
    comment: {
      en: "The ombre brow service was amazing! The shape perfectly suits my face and the color is so natural. The staff was professional and made me feel comfortable throughout.",
      vi: "Dịch vụ chân mày ombre thật tuyệt vời! Hình dáng phù hợp hoàn hảo với khuôn mặt của tôi và màu sắc rất tự nhiên. Nhân viên rất chuyên nghiệp và làm tôi cảm thấy thoải mái trong suốt quá trình.",
    },
    name: {
      en: "Hanie Pham",
      vi: "Hanie Pham",
    },
    shortName: {
      en: "LP",
      vi: "LP",
    },
  },
];

const ServicePreviews = [
  {
    title: {
      en: "Eyelash Extensions",
      vi: "Nối Mi",
    },

    description: {
      en: "From classic to volume lashes, enhance your eyes with our premium extensions.",
      vi: "Từ mi classic đến volume, làm nổi bật đôi mắt của bạn với dịch vụ nối mi cao cấp.",
    },
    buttonTitle: {
      en: "View Services",
      vi: "Xem dịch vụ",
    },
    imageLink: "/images/main/eyelashmenu.jpg",
  },
  {
    title: {
      en: "Nail care Services",
      vi: "Chăm Sóc Móng",
    },

    description: {
      en: "Express your style with our creative nail designs and premium treatments.",
      vi: "Thể hiện phong cách của bạn với các thiết kế móng sáng tạo và dịch vụ cao cấp.",
    },
    buttonTitle: {
      en: "Explore Designs",
      vi: "Khám Phá Thiết Kế",
    },
    imageLink: "/images/main/nailsmenu.jpg",
  },
  {
    title: {
      en: "Eyebrow Styling",
      vi: "Tạo Dáng Chân Mày",
    },

    description: {
      en: "Frame your face perfectly with our expert eyebrow shaping and styling services.",
      vi: "Tạo khung cho khuôn mặt hoàn hảo với dịch vụ tạo dáng và định hình chân mày chuyên nghiệp.",
    },
    buttonTitle: {
      en: "See Options",
      vi: "Xem Các Lựa Chọn",
    },
    imageLink: "/images/main/eyebrowmenu.jpg",
  },
];
