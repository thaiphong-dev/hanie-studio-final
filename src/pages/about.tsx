import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/common/button";
import { useStore } from "@/stores/useStore";
import { useState, useEffect } from "react";
import {
  Star,
  Favorite,
  Security,
  EmojiEvents,
  Group,
  AccessTime,
  LocationOn,
  Phone,
  AutoAwesome,
  Diamond,
  Spa,
} from "@mui/icons-material";

export default function AboutPage() {
  const { language } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stats = [
    {
      icon: <Group className="text-2xl" />,
      number: "5000+",
      label: language === "en" ? "Happy Clients" : "Khách hàng hài lòng",
    },
    {
      icon: <EmojiEvents className="text-2xl" />,
      number: "5+",
      label: language === "en" ? "Years Experience" : "Năm kinh nghiệm",
    },
    {
      icon: <Star className="text-2xl" />,
      number: "4.9",
      label: language === "en" ? "Average Rating" : "Đánh giá trung bình",
    },
    {
      icon: <Favorite className="text-2xl" />,
      number: "100%",
      label: language === "en" ? "Satisfaction" : "Hài lòng",
    },
  ];

  const values = [
    {
      icon: <Diamond className="text-3xl text-accent" />,
      title: language === "en" ? "Premium Quality" : "Chất Lượng Cao Cấp",
      description: language === "en" 
        ? "We use only the finest materials and latest techniques to ensure exceptional results"
        : "Chúng tôi chỉ sử dụng những nguyên liệu tốt nhất và kỹ thuật hiện đại để đảm bảo kết quả hoàn hảo",
    },
    {
      icon: <Security className="text-3xl text-accent" />,
      title: language === "en" ? "Safety First" : "An Toàn Trên Hết",
      description: language === "en"
        ? "Your safety is our priority. We maintain strict hygiene standards and use safe products"
        : "Sự an toàn của bạn là ưu tiên hàng đầu. Chúng tôi duy trì tiêu chuẩn vệ sinh nghiêm ngặt",
    },
    {
      icon: <Spa className="text-3xl text-accent" />,
      title: language === "en" ? "Personal Care" : "Chăm Sóc Cá Nhân",
      description: language === "en"
        ? "Every service is customized to your unique needs and preferences"
        : "Mỗi dịch vụ đều được tùy chỉnh theo nhu cầu và sở thích riêng của bạn",
    },
  ];

  const services = [
    {
      title: language === "en" ? "Eyelash Extensions" : "Nối Mi",
      description: language === "en" 
        ? "Professional lash extensions for natural, beautiful eyes"
        : "Nối mi chuyên nghiệp cho đôi mắt tự nhiên, xinh đẹp",
      image: "/images/services-eyelash.jpg",
    },
    {
      title: language === "en" ? "Eyebrow Services" : "Dịch Vụ Lông Mày",
      description: language === "en"
        ? "Perfect brows that frame your face beautifully"
        : "Lông mày hoàn hảo tạo khung cho khuôn mặt xinh đẹp",
      image: "/images/services-eyebrow.jpg",
    },
    {
      title: language === "en" ? "Nail Art" : "Nghệ Thuật Nail",
      description: language === "en"
        ? "Creative nail designs and professional nail care"
        : "Thiết kế nail sáng tạo và chăm sóc móng chuyên nghiệp",
      image: "/images/services-nails.jpg",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className={`flex-grow pt-24 bg-background text-foreground transition-all duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
        {/* Hero Section */}
        <section className="relative h-[70vh] min-h-[500px] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/about-preview.jpg"
              alt="Hanie Studio"
              fill
              className="object-cover brightness-[0.7] scale-105 transition-transform duration-[20s] hover:scale-110"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-accent/30 via-accent/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/10 to-background/20" />
          </div>
          
                     {/* Floating Elements */}
           <div className="absolute inset-0 overflow-hidden pointer-events-none">
             <div className="absolute top-20 left-10 animate-float">
               <AutoAwesome className="text-accent/30 text-4xl" />
             </div>
             <div className="absolute top-40 right-20 animate-float-delayed">
               <Favorite className="text-accent/20 text-3xl" />
             </div>
             <div className="absolute bottom-40 left-20 animate-float-slow">
               <Star className="text-accent/25 text-2xl" />
             </div>
           </div>

           <div className="container-custom relative z-10">
             <div className="max-w-4xl">
               <div className="mb-6">
                 <AutoAwesome className="text-accent text-2xl mb-4 animate-pulse" />
               </div>
              <h1 className="heading-xl text-white mb-6 leading-tight">
                {language === "en" ? "About Hanie Studio" : "Về Hanie Studio"}
              </h1>
              <p className="body-lg text-white/95 mb-8 leading-relaxed">
                {language === "en"
                  ? "Where beauty meets excellence in the heart of Quy Nhon"
                  : "Nơi vẻ đẹp gặp gỡ sự xuất sắc tại trung tâm Quy Nhơn"}
              </p>
              <div className="flex items-center gap-4 text-white/80">
                <div className="w-1 h-8 bg-accent rounded-full"></div>
                <p className="body-sm italic">
                  {language === "en" 
                    ? "Crafting beauty, one client at a time"
                    : "Tạo nên vẻ đẹp, từng khách hàng một"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gradient-to-b from-secondary/20 to-secondary/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)]"></div>
          <div className="container-custom relative z-10">
            <div className="text-center mb-12">
              <h2 className="heading-lg text-accent mb-4">
                {language === "en" ? "Our Achievements" : "Thành Tựu Của Chúng Tôi"}
              </h2>
              <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
                {language === "en"
                  ? "Numbers that tell our story of dedication and excellence"
                  : "Những con số kể câu chuyện về sự tận tâm và xuất sắc của chúng tôi"}
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-accent/20 to-accent/10 rounded-full flex items-center justify-center text-accent group-hover:scale-110 transition-all duration-300 shadow-lg">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="heading-lg text-accent mb-2 group-hover:scale-105 transition-transform duration-300">{stat.number}</div>
                  <p className="body-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent"></div>
          <div className="container-custom relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                             <div className="space-y-8">
                 <div>
                   <AutoAwesome className="text-accent text-2xl mb-4" />
                   <h2 className="heading-lg text-accent mb-6">
                    {language === "en" ? "Our Story" : "Câu Chuyện Của Chúng Tôi"}
                  </h2>
                </div>
                <div className="space-y-6 body-base text-muted-foreground leading-relaxed">
                  <p className="text-lg">
                    {language === "en"
                      ? "Founded in 2019, Hanie Studio began as a small beauty salon with a big dream - to bring premium beauty services to Quy Nhon. What started as a passion project has grown into one of the city's most trusted beauty destinations."
                      : "Được thành lập vào năm 2019, Hanie Studio bắt đầu như một salon làm đẹp nhỏ với một ước mơ lớn - mang những dịch vụ làm đẹp cao cấp đến Quy Nhơn. Từ một dự án đam mê, chúng tôi đã phát triển thành một trong những điểm đến làm đẹp đáng tin cậy nhất của thành phố."}
                  </p>
                  <p>
                    {language === "en"
                      ? "Our journey has been driven by a commitment to excellence, innovation, and most importantly, our clients' satisfaction. We believe that everyone deserves to feel beautiful and confident in their own skin."
                      : "Hành trình của chúng tôi được thúc đẩy bởi cam kết về sự xuất sắc, đổi mới và quan trọng nhất là sự hài lòng của khách hàng. Chúng tôi tin rằng mọi người đều xứng đáng cảm thấy đẹp và tự tin với chính mình."}
                  </p>
                  <p>
                    {language === "en"
                      ? "Today, we're proud to serve thousands of satisfied clients, offering a comprehensive range of beauty services from eyelash extensions to nail art, all delivered with the same dedication to quality and care."
                      : "Ngày nay, chúng tôi tự hào phục vụ hàng nghìn khách hàng hài lòng, cung cấp đa dạng dịch vụ làm đẹp từ nối mi đến nghệ thuật nail, tất cả đều được thực hiện với cùng sự tận tâm về chất lượng và chăm sóc."}
                  </p>
                </div>
              </div>
              <div className="relative group">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-accent/20 transition-all duration-500">
                  <Image
                    src="/images/about-preview.jpg"
                    alt="Hanie Studio"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 bg-gradient-to-br from-accent to-accent/80 text-white p-8 rounded-2xl shadow-xl">
                  <p className="heading-sm">2019</p>
                  <p className="body-sm opacity-90">
                    {language === "en" ? "Founded" : "Thành lập"}
                  </p>
                </div>
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-accent/20 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-24 bg-gradient-to-b from-secondary/10 to-secondary/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.1),transparent)]"></div>
          <div className="container-custom relative z-10">
            <div className="text-center mb-16">
              <div className="flex justify-center mb-6">
                <Diamond className="text-accent text-3xl" />
              </div>
              <h2 className="heading-lg text-accent mb-4">
                {language === "en" ? "Our Values" : "Giá Trị Của Chúng Tôi"}
              </h2>
              <p className="body-lg text-muted-foreground max-w-3xl mx-auto">
                {language === "en"
                  ? "The principles that guide everything we do at Hanie Studio"
                  : "Những nguyên tắc định hướng mọi việc chúng tôi làm tại Hanie Studio"}
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div key={index} className="bg-card/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl text-center group hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 border border-white/10">
                  <div className="flex justify-center mb-6">
                    <div className="group-hover:scale-110 transition-transform duration-300">
                      {value.icon}
                    </div>
                  </div>
                  <h3 className="heading-sm text-accent mb-4">{value.title}</h3>
                  <p className="body-base text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Services */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-l from-accent/5 to-transparent"></div>
          <div className="container-custom relative z-10">
            <div className="text-center mb-16">
              <div className="flex justify-center mb-6">
                <Spa className="text-accent text-3xl" />
              </div>
              <h2 className="heading-lg text-accent mb-4">
                {language === "en" ? "Our Services" : "Dịch Vụ Của Chúng Tôi"}
              </h2>
              <p className="body-lg text-muted-foreground max-w-3xl mx-auto">
                {language === "en"
                  ? "Comprehensive beauty services tailored to your needs"
                  : "Dịch vụ làm đẹp toàn diện được tùy chỉnh theo nhu cầu của bạn"}
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={index} className="group">
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6 shadow-xl group-hover:shadow-2xl group-hover:shadow-accent/20 transition-all duration-500">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <h3 className="heading-sm text-accent mb-3 group-hover:text-accent/80 transition-colors duration-300">{service.title}</h3>
                  <p className="body-base text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location & Contact */}
        <section className="py-24 bg-gradient-to-b from-secondary/20 to-secondary/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.1),transparent)]"></div>
          <div className="container-custom relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div>
                  <LocationOn className="text-accent text-3xl mb-4" />
                  <h2 className="heading-lg text-accent mb-6">
                    {language === "en" ? "Visit Us" : "Ghé Thăm Chúng Tôi"}
                  </h2>
                </div>
                <div className="space-y-8">
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-accent/10 rounded-full flex items-center justify-center text-accent mt-1 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <LocationOn />
                    </div>
                    <div>
                      <h3 className="heading-sm text-accent mb-3">
                        {language === "en" ? "Address" : "Địa Chỉ"}
                      </h3>
                      <p className="body-base text-muted-foreground leading-relaxed">
                        55 Nguyễn Nhạc, Quy Nhơn, Bình Định
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-accent/10 rounded-full flex items-center justify-center text-accent mt-1 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Phone />
                    </div>
                    <div>
                      <h3 className="heading-sm text-accent mb-3">
                        {language === "en" ? "Phone" : "Điện Thoại"}
                      </h3>
                      <p className="body-base text-muted-foreground leading-relaxed">
                        0967.273.066
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-accent/10 rounded-full flex items-center justify-center text-accent mt-1 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <AccessTime />
                    </div>
                    <div>
                      <h3 className="heading-sm text-accent mb-3">
                        {language === "en" ? "Opening Hours" : "Giờ Mở Cửa"}
                      </h3>
                      <p className="body-base text-muted-foreground leading-relaxed">
                        {language === "en" 
                          ? "Monday - Sunday: 8:00 AM - 8:00 PM"
                          : "Thứ 2 - Chủ nhật: 8:00 - 20:00"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-accent/20 transition-all duration-500">
                  <Image
                    src="/images/hero-bg.jpg"
                    alt="Hanie Studio Location"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute -top-4 -right-4 w-6 h-6 bg-accent/30 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-accent via-accent/90 to-accent/80 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)]"></div>
                     <div className="container-custom relative z-10 text-center">
             <div className="mb-8">
               <AutoAwesome className="text-white text-3xl mx-auto mb-6" />
             </div>
             <h2 className="heading-lg text-white mb-6">
               {language === "en" 
                 ? "Ready to Experience the Hanie Studio Difference?"
                 : "Sẵn Sàng Trải Nghiệm Sự Khác Biệt Của Hanie Studio?"}
             </h2>
             <p className="body-lg text-white/95 max-w-3xl mx-auto mb-10 leading-relaxed">
               {language === "en"
                 ? "Book your appointment today and let our team of professionals take care of your beauty needs."
                 : "Đặt lịch hẹn ngay hôm nay và để đội ngũ chuyên nghiệp của chúng tôi chăm sóc nhu cầu làm đẹp của bạn."}
             </p>
             <div className="flex flex-col sm:flex-row gap-6 justify-center">
               <Button variant="secondary" size="large" className="group">
                 <Link href="/booking" className="flex items-center gap-2">
                   <AutoAwesome className="text-sm group-hover:animate-pulse" />
                   {language === "en" ? "Book Appointment" : "Đặt Lịch Hẹn"}
                 </Link>
               </Button>
               <Button variant="primary" size="large" className="group">
                 <Link href="/services" className="flex items-center gap-2">
                   <Spa className="text-sm group-hover:animate-pulse" />
                   {language === "en" ? "View Services" : "Xem Dịch Vụ"}
                 </Link>
               </Button>
             </div>
          </div>
        </section>
      </main>
    </div>
  );
}
