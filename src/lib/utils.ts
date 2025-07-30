import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
export type Language = "en" | "vi";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDuration(minutes: number, lang: Language = "vi"): string {
  if (lang === "en") {
    if (minutes < 60) {
      return `${minutes} minutes`;
    }

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (remainingMinutes === 0) {
      return `${hours} hour${hours > 1 ? "s" : ""}`;
    }

    return `${hours} hour${hours > 1 ? "s" : ""} ${remainingMinutes} min`;
  } else {
    if (minutes < 60) {
      return `${minutes} phút`;
    }

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (remainingMinutes === 0) {
      return `${hours} giờ`;
    }

    return `${hours} giờ ${remainingMinutes} phút`;
  }
}

export const translations = {
  common: {
    home: {
      en: "Home",
      vi: "Trang Chủ",
    },
    services: {
      en: "Services",
      vi: "Dịch Vụ",
    },
    gallery: {
      en: "Gallery",
      vi: "Bộ Sưu Tập",
    },
    about: {
      en: "About",
      vi: "Giới Thiệu",
    },
    contact: {
      en: "Contact",
      vi: "Liên Hệ",
    },
    bookNow: {
      en: "Book Now",
      vi: "Đặt Lịch",
    },
    viewMore: {
      en: "View More",
      vi: "Xem Thêm",
    },
    allServices: {
      en: "All Services",
      vi: "Tất Cả Dịch Vụ",
    },
    eyelashExtensions: {
      en: "Eyelash Extensions",
      vi: "Nối Mi",
    },
    nailServices: {
      en: "Nail Services",
      vi: "Dịch Vụ Móng",
    },
    eyebrowStyling: {
      en: "Eyebrow Styling",
      vi: "Tạo Dáng Chân Mày",
    },
    popular: {
      en: "Popular",
      vi: "Phổ Biến",
    },
    loading: {
      en: "Loading...",
      vi: "Đang tải...",
    },
    noResults: {
      en: "No results found",
      vi: "Không tìm thấy kết quả",
    },
  },
  home: {
    hero: {
      title: {
        en: "Elevate Your Beauty at Hanie Studio",
        vi: "Nâng Tầm Vẻ Đẹp Tại Hanie Studio",
      },
      subtitle: {
        en: "Premium eyelash extensions, nail art, and eyebrow styling in Quy Nhon. Experience beauty services that enhance your natural features.",
        vi: "Nối mi cao cấp, nghệ thuật móng và tạo dáng chân mày tại Quy Nhơn. Trải nghiệm các dịch vụ làm đẹp nâng cao vẻ đẹp tự nhiên của bạn.",
      },
      bookButton: {
        en: "Book Appointment",
        vi: "Đặt Lịch Hẹn",
      },
      exploreButton: {
        en: "Explore Services",
        vi: "Khám Phá Dịch Vụ",
      },
    },
    services: {
      title: {
        en: "Our Premium Services",
        vi: "Dịch Vụ Của Chúng Tôi",
      },
      subtitle: {
        en: "Discover our range of beauty services designed to enhance your natural beauty and boost your confidence.",
        vi: "Khám phá các dịch vụ làm đẹp của chúng tôi được thiết kế để nâng cao vẻ đẹp tự nhiên và tăng sự tự tin của bạn.",
      },
    },
    about: {
      title: {
        en: "Welcome to Hanie Studio",
        vi: "Chào Mừng Đến Với Hanie Studio",
      },
      description1: {
        en: "Founded in 2020 in Quy Nhon, Hanie Studio is proud to be a trusted and professional beauty destination, specializing in nails, eyelash extensions, and eyebrow styling. We began with a strong foundation in Korean-inspired nail and eyelash services, bringing a soft, refined, and modern touch that reflects the elegance of popular Asian beauty trends.",
        vi: "Được thành lập vào năm 2020 tại Quy Nhơn, Hanie Studio tự hào là địa điểm làm đẹp uy tín và chuyên nghiệp về nails, eyelash và eyebrow. Chúng tôi khởi đầu với thế mạnh về nails và eyelash theo phong cách Hàn Quốc, mang đến vẻ đẹp nhẹ nhàng, tinh tế và hiện đại – phù hợp với xu hướng làm đẹp châu Á được ưa chuộng.",
      },
      description2: {
        en: "With a team of skilled and passionate technicians, Hanie Studio is committed to delivering a luxurious and relaxing experience through high-quality, safe services. We use only premium, authentic products and continuously update our techniques to keep up with the latest industry trends — helping you shine with confidence, whether it’s for everyday beauty or special occasions.",
        vi: "Với đội ngũ kỹ thuật viên chuyên nghiệp và tận tâm, Hanie Studio cam kết mang đến trải nghiệm thư giãn, sang trọng cùng dịch vụ chất lượng cao. Chúng tôi chỉ sử dụng sản phẩm chính hãng, an toàn và luôn cập nhật những kỹ thuật, xu hướng mới nhất để giúp bạn tự tin tỏa sáng – dù là trong ngày thường hay những dịp đặc biệt.",
      },
      button: {
        en: "Learn More About Us",
        vi: "Tìm Hiểu Thêm Về Chúng Tôi",
      },
      since: {
        en: "Since 2020",
        vi: "Since 2020",
      },
      subtitle: {
        en: "Hanie Studio In Quy Nhon",
        vi: "Hanie Studio In Quy Nhon",
      },
    },
    testimonials: {
      title: {
        en: "What Our Clients Say",
        vi: "Khách Hàng Nói Gì Về Chúng Tôi",
      },
      subtitle: {
        en: "Don't just take our word for it. Here's what our clients have to say about their experiences at Hanie Studio.",
        vi: "Đừng chỉ tin vào lời chúng tôi. Đây là những gì khách hàng nói về trải nghiệm của họ tại Hanie Studio.",
      },
      button: {
        en: "Read More Reviews",
        vi: "Đọc Thêm Đánh Giá",
      },
    },
    cta: {
      title: {
        en: "Ready to Enhance Your Beauty?",
        vi: "Sẵn Sàng Nâng Tầm Vẻ Đẹp Của Bạn?",
      },
      description: {
        en: "Book your appointment today and experience the Hanie Studio difference. Our team of skilled professionals is ready to help you look and feel your best.",
        vi: "Đặt lịch hẹn ngay hôm nay và trải nghiệm sự khác biệt tại Hanie Studio. Đội ngũ chuyên gia của chúng tôi sẵn sàng giúp bạn trông đẹp nhất và cảm thấy tốt nhất.",
      },
      button: {
        en: "Book Your Appointment",
        vi: "Đặt Lịch Hẹn",
      },
    },
  },
  booking: {
    title: {
      en: "Book Your Appointment",
      vi: "Đặt Lịch Hẹn",
    },
    step1: {
      title: {
        en: "Select Service",
        vi: "Chọn Dịch Vụ",
      },
    },
    step2: {
      title: {
        en: "Choose Date & Time",
        vi: "Chọn Ngày & Giờ",
      },
      selectDate: {
        en: "Select Date",
        vi: "Chọn Ngày",
      },
      selectTime: {
        en: "Select Time",
        vi: "Chọn Giờ",
      },
    },
    step3: {
      title: {
        en: "Your Details",
        vi: "Thông Tin Của Bạn",
      },
      fullName: {
        en: "Full Name",
        vi: "Họ Tên",
      },
      phone: {
        en: "Phone Number",
        vi: "Số Điện Thoại",
      },
      email: {
        en: "Email Address",
        vi: "Địa Chỉ Email",
      },
      notes: {
        en: "Special Requests or Notes",
        vi: "Yêu Cầu Đặc Biệt hoặc Ghi Chú",
      },
      notesPlaceholder: {
        en: "Any special requests or information we should know?",
        vi: "Bất kỳ yêu cầu đặc biệt hoặc thông tin nào chúng tôi nên biết?",
      },
    },
    summary: {
      title: {
        en: "Booking Summary",
        vi: "Tóm Tắt Đặt Lịch",
      },
      service: {
        en: "Service",
        vi: "Dịch Vụ",
      },
      date: {
        en: "Date",
        vi: "Ngày",
      },
      time: {
        en: "Time",
        vi: "Giờ",
      },
    },
    buttons: {
      continue: {
        en: "Continue",
        vi: "Tiếp Tục",
      },
      back: {
        en: "Back",
        vi: "Quay Lại",
      },
      confirm: {
        en: "Confirm Booking",
        vi: "Xác Nhận Đặt Lịch",
      },
      confirming: {
        en: "Confirming...",
        vi: "Đang Xác Nhận...",
      },
    },
    success: {
      title: {
        en: "Booking Confirmed!",
        vi: "Đã Xác Nhận Đặt Lịch!",
      },
      message: {
        en: "Thank you for booking with Hanie Studio. We've sent a confirmation email with all the details. We look forward to seeing you soon!",
        vi: "Cảm ơn bạn đã đặt lịch với Hanie Studio. Chúng tôi đã gửi email xác nhận với tất cả các chi tiết. Chúng tôi mong được gặp bạn sớm!",
      },
      button: {
        en: "Return to Home",
        vi: "Quay Về Trang Chủ",
      },
    },
  },
};
