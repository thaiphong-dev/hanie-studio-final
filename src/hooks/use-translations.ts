import { usePathname } from "next/navigation";
import { useMemo } from "react";

// Translations
const translations = {
  en: {
    // About page
    "about.hero.title": "About Hanie Studio",
    "about.hero.subtitle":
      "Our story, mission, and the team behind your beauty experience",
    "about.hero.alt": "About Us",

    "about.story.title": "Our Story",
    "about.story.p1":
      "Founded in 2018, Hanie Studio was born from a passion for beauty and a desire to create a sanctuary where clients could receive premium beauty services in a relaxing environment.",
    "about.story.p2":
      "What started as a small nail and lash studio has grown into a comprehensive beauty destination, offering specialized services in nail art, eyelash extensions, and eyebrow styling, all delivered with the same dedication to quality and customer satisfaction.",
    "about.story.p3":
      "Over the years, we've had the privilege of serving thousands of clients, helping them look and feel their best for everyday life and special occasions. Our commitment to excellence has earned us a reputation as one of Bangkok's premier beauty studios.",
    "about.story.imageAlt": "Our Studio",

    "about.services.title": "Our Specialties",
    "about.services.description":
      "At Hanie Studio, we focus on three core beauty services, perfecting each to provide you with exceptional results and experiences.",

    "about.services.nails.title": "Nail Art & Care",
    "about.services.nails.description":
      "From classic manicures to intricate nail art designs, our nail services are designed to give you beautiful, healthy nails that make a statement.",

    "about.services.eyelash.title": "Eyelash Extensions",
    "about.services.eyelash.description":
      "Our lash technicians create custom lash looks that enhance your natural beauty, from subtle everyday styles to dramatic evening looks.",

    "about.services.eyebrow.title": "Eyebrow Styling",
    "about.services.eyebrow.description":
      "Perfect the frame of your face with our eyebrow services, including shaping, tinting, and microblading for defined, natural-looking brows.",

    "about.team.title": "Meet Our Team",

    "about.cta.title": "Experience the Hanie Studio Difference",
    "about.cta.description":
      "Book your appointment today and let our team of professionals take care of your beauty needs.",
    "about.cta.bookButton": "Book Your Appointment",
    "about.cta.galleryButton": "View Our Gallery",

    // Gallery page
    "gallery.hero.title": "Our Gallery",
    "gallery.hero.subtitle":
      "Explore our work and get inspired for your next beauty treatment",
    "gallery.hero.alt": "Gallery",

    "gallery.categories.all": "All",
    "gallery.categories.nails": "Nails",
    "gallery.categories.eyelash": "Eyelash",
    "gallery.categories.eyebrow": "Eyebrow",

    "gallery.featured.title": "Featured Work",
    "gallery.featured.subtitle": "Our most popular and stunning creations",

    "gallery.nails.title": "Nail Art Gallery",
    "gallery.nails.subtitle":
      "Creative and elegant nail designs for every occasion",

    "gallery.eyelash.title": "Eyelash Extensions",
    "gallery.eyelash.subtitle":
      "Beautiful lash transformations that enhance your natural beauty",

    "gallery.eyebrow.title": "Eyebrow Styling",
    "gallery.eyebrow.subtitle": "Perfect brows that frame and define your face",

    "gallery.cta.title": "Ready to Transform Your Look?",
    "gallery.cta.description":
      "Book an appointment with our skilled beauty professionals today.",
    "gallery.cta.button": "Book Now",
  },
  vi: {
    // About page
    "about.hero.title": "Về Hanie Studio",
    "about.hero.subtitle":
      "Câu chuyện, sứ mệnh và đội ngũ đằng sau trải nghiệm làm đẹp của bạn",
    "about.hero.alt": "Về Chúng Tôi",

    "about.story.title": "Câu Chuyện Của Chúng Tôi",
    "about.story.p1":
      "Được thành lập vào năm 2018, Hanie Studio ra đời từ niềm đam mê làm đẹp và mong muốn tạo ra một không gian nơi khách hàng có thể nhận được dịch vụ làm đẹp cao cấp trong môi trường thư giãn.",
    "about.story.p2":
      "Từ một studio nhỏ chuyên về nail và mi, chúng tôi đã phát triển thành một điểm đến làm đẹp toàn diện, cung cấp các dịch vụ chuyên biệt về nghệ thuật nail, nối mi và tạo kiểu lông mày, tất cả đều được thực hiện với sự tận tâm về chất lượng và sự hài lòng của khách hàng.",
    "about.story.p3":
      "Qua nhiều năm, chúng tôi đã có vinh dự phục vụ hàng nghìn khách hàng, giúp họ trông đẹp và cảm thấy tự tin hơn trong cuộc sống hàng ngày và các dịp đặc biệt. Cam kết về sự xuất sắc đã giúp chúng tôi có được danh tiếng là một trong những studio làm đẹp hàng đầu tại Bangkok.",
    "about.story.imageAlt": "Studio Của Chúng Tôi",

    "about.services.title": "Chuyên Môn Của Chúng Tôi",
    "about.services.description":
      "Tại Hanie Studio, chúng tôi tập trung vào ba dịch vụ làm đẹp cốt lõi, hoàn thiện từng dịch vụ để mang đến cho bạn kết quả và trải nghiệm đặc biệt.",

    "about.services.nails.title": "Nghệ Thuật & Chăm Sóc Móng",
    "about.services.nails.description":
      "Từ mẫu móng cổ điển đến các thiết kế nghệ thuật phức tạp, dịch vụ nail của chúng tôi được thiết kế để mang đến cho bạn bộ móng đẹp, khỏe mạnh và ấn tượng.",

    "about.services.eyelash.title": "Nối Mi",
    "about.services.eyelash.description":
      "Các chuyên gia mi của chúng tôi tạo ra những kiểu mi tùy chỉnh làm nổi bật vẻ đẹp tự nhiên của bạn, từ phong cách hàng ngày tinh tế đến kiểu dáng buổi tối ấn tượng.",

    "about.services.eyebrow.title": "Tạo Kiểu Lông Mày",
    "about.services.eyebrow.description":
      "Hoàn thiện khung khuôn mặt của bạn với các dịch vụ lông mày của chúng tôi, bao gồm tạo hình, nhuộm và điêu khắc để có được lông mày rõ ràng, trông tự nhiên.",

    "about.team.title": "Gặp Gỡ Đội Ngũ Của Chúng Tôi",

    "about.cta.title": "Trải Nghiệm Sự Khác Biệt Tại Hanie Studio",
    "about.cta.description":
      "Đặt lịch hẹn ngay hôm nay và để đội ngũ chuyên gia của chúng tôi chăm sóc nhu cầu làm đẹp của bạn.",
    "about.cta.bookButton": "Đặt Lịch Hẹn",
    "about.cta.galleryButton": "Xem Bộ Sưu Tập",

    // Gallery page
    "gallery.hero.title": "Bộ Sưu Tập Của Chúng Tôi",
    "gallery.hero.subtitle":
      "Khám phá các tác phẩm của chúng tôi và lấy cảm hứng cho lần làm đẹp tiếp theo của bạn",
    "gallery.hero.alt": "Bộ Sưu Tập",

    "gallery.categories.all": "Tất Cả",
    "gallery.categories.nails": "Móng",
    "gallery.categories.eyelash": "Mi",
    "gallery.categories.eyebrow": "Lông Mày",

    "gallery.featured.title": "Tác Phẩm Nổi Bật",
    "gallery.featured.subtitle":
      "Những sáng tạo phổ biến và ấn tượng nhất của chúng tôi",

    "gallery.nails.title": "Bộ Sưu Tập Nghệ Thuật Móng",
    "gallery.nails.subtitle":
      "Thiết kế móng sáng tạo và thanh lịch cho mọi dịp",

    "gallery.eyelash.title": "Nối Mi",
    "gallery.eyelash.subtitle":
      "Những biến đổi mi đẹp làm nổi bật vẻ đẹp tự nhiên của bạn",

    "gallery.eyebrow.title": "Tạo Kiểu Lông Mày",
    "gallery.eyebrow.subtitle":
      "Lông mày hoàn hảo tạo khung và định hình khuôn mặt của bạn",

    "gallery.cta.title": "Sẵn Sàng Thay Đổi Diện Mạo Của Bạn?",
    "gallery.cta.description":
      "Đặt lịch hẹn với các chuyên gia làm đẹp tài năng của chúng tôi ngay hôm nay.",
    "gallery.cta.button": "Đặt Lịch Ngay",
  },
};

export function useTranslations() {
  const pathname = usePathname();
  const locale = pathname?.startsWith("/vi") ? "vi" : "en";

  const t = useMemo(() => {
    return (key: string) => {
      return (
        translations[locale as "en" | "vi"][
          key as keyof (typeof translations)["en"]
        ] || key
      );
    };
  }, [locale]);

  return { t, locale };
}
