import type { Service } from "@/types";

export const nailServices: Service[] = [
  {
    id: "gel-polish",
    name: {
      en: "Gel Polish (Sơn Gel)",
      vi: "Sơn Gel",
    },
    category: "nails",
    description: {
      en: "Long-lasting, chip-resistant gel polish that gives your nails a glossy, perfect finish for up to two weeks.",
      vi: "Sơn gel bền lâu, chống sứt mẻ mang lại cho móng tay của bạn lớp hoàn thiện bóng mượt, hoàn hảo lên đến hai tuần.",
    },
    price: {
      min: 90000,
    },
    duration: 45,
    image: "/images/services/nails/gel.jpg",
    popular: true,
  },
  {
    id: "nail-strengthening",
    name: {
      en: "Nail Strengthening (Cứng Móng)",
      vi: "Cứng Móng",
    },
    category: "nails",
    description: {
      en: "Specialized treatment that reinforces weak or brittle nails, preventing breakage and promoting healthy growth.",
      vi: "Phương pháp điều trị chuyên biệt giúp củng cố móng yếu hoặc dễ gãy, ngăn ngừa gãy móng và thúc đẩy sự phát triển khỏe mạnh.",
    },
    price: {
      min: 20000,
    },
    duration: 20,
    image: "/images/services/nails/nails1.jpg",
  },
  {
    id: "ombre-gradient",
    name: {
      en: "Ombre/Gradient (Mắt Mèo/Trắng Gương)",
      vi: "Mắt Mèo/Trắng Gương",
    },
    category: "nails",
    description: {
      en: "Stunning color transition effect that creates a sophisticated, eye-catching gradient on each nail.",
      vi: "Hiệu ứng chuyển màu tuyệt đẹp tạo nên một gradient tinh tế, bắt mắt trên mỗi móng tay.",
    },
    price: {
      min: 15000,
    },
    duration: 15,
    image: "/images/services/nails/ombre.jpg",
    popular: true,
  },
  {
    id: "nail-art",
    name: {
      en: "Nail Art (Vẽ)",
      vi: "Vẽ",
    },
    category: "nails",
    description: {
      en: "Custom hand-painted designs to express your personality and style. From simple patterns to intricate artwork.",
      vi: "Thiết kế vẽ tay tùy chỉnh để thể hiện cá tính và phong cách của bạn. Từ họa tiết đơn giản đến tác phẩm nghệ thuật phức tạp.",
    },
    price: {
      min: 10000,
      max: 50000,
    },
    duration: 30,
    image: "/images/services/nails/ve.jpg",
  },
  {
    id: "nail-stickers",
    name: {
      en: "Nail Stickers (Sticker)",
      vi: "Sticker",
    },
    category: "nails",
    description: {
      en: "Quick and easy way to add designs to your nails with high-quality, durable stickers in countless styles.",
      vi: "Cách nhanh chóng và dễ dàng để thêm họa tiết cho móng tay với sticker chất lượng cao, bền bỉ với vô số kiểu dáng.",
    },
    price: {
      min: 5000,
      max: 20000,
    },
    duration: 15,
    image: "/images/services/nails/nails2.jpg",
  },
  {
    id: "stamping",
    name: {
      en: "Stamping (Ấn)",
      vi: "Ấn",
    },
    category: "nails",
    description: {
      en: "Perfect, precise patterns applied with specialized stamping tools for consistent, professional results.",
      vi: "Họa tiết hoàn hảo, chính xác được áp dụng với các công cụ đóng dấu chuyên dụng cho kết quả nhất quán, chuyên nghiệp.",
    },
    price: {
      min: 10000,
      max: 30000,
    },
    duration: 20,
    image: "/images/services/nails/nails1.jpg",
  },
  {
    id: "nail-extension-glue",
    name: {
      en: "Nail Extension with Glue (Nối Móng Keo)",
      vi: "Nối Móng Keo",
    },
    category: "nails",
    description: {
      en: "Lengthen your natural nails with durable extensions applied with professional-grade adhesive.",
      vi: "Kéo dài móng tự nhiên của bạn với phần nối bền bỉ được áp dụng bằng keo chuyên nghiệp.",
    },
    price: {
      min: 100000,
    },
    duration: 60,
    image: "/images/services/nails/noi.jpg",
  },
  {
    id: "nail-extension-gel",
    name: {
      en: "Nail Extension with Gel (Nối Móng Gel)",
      vi: "Nối Móng Gel",
    },
    category: "nails",
    description: {
      en: "Premium nail extensions using gel for a more natural look and feel with superior durability.",
      vi: "Nối móng cao cấp sử dụng gel cho vẻ ngoài và cảm giác tự nhiên hơn với độ bền vượt trội.",
    },
    price: {
      min: 120000,
    },
    duration: 75,
    image: "/images/services/nails/nails.jpg",
    popular: true,
  },
  {
    id: "acrylic-gel-extension",
    name: {
      en: "Acrylic/Gel Extension (Bột/Gel)",
      vi: "Bột/Gel",
    },
    category: "nails",
    description: {
      en: "Full set of extensions using either acrylic or gel for customized length and shape with maximum strength.",
      vi: "Bộ móng nối đầy đủ sử dụng bột acrylic hoặc gel để tùy chỉnh độ dài và hình dáng với độ bền tối đa.",
    },
    price: {
      min: 250000,
    },
    duration: 90,
    image: "/images/services/nails/ombre.jpg",
  },
  {
    id: "nail-charms",
    name: {
      en: "Nail Charms/Stones (Charm/Đính Đá)",
      vi: "Charm/Đính Đá",
    },
    category: "nails",
    description: {
      en: "Elevate your manicure with sparkling stones, pearls, or metallic charms for a luxurious, eye-catching finish.",
      vi: "Nâng tầm mẫu móng của bạn với đá lấp lánh, ngọc trai hoặc charm kim loại cho lớp hoàn thiện sang trọng, bắt mắt.",
    },
    price: {
      min: 10000,
      max: 100000,
    },
    duration: 30,
    image: "/images/services/nails/nails2.jpg",
  },
  {
    id: "gel-removal",
    name: {
      en: "Gel Removal (Phá Gel)",
      vi: "Phá Gel",
    },
    category: "nails",
    description: {
      en: "Professional removal of gel polish or extensions that protects your natural nails from damage.",
      vi: "Tháo gel chuyên nghiệp hoặc móng nối bảo vệ móng tự nhiên của bạn khỏi hư hại.",
    },
    price: {
      min: 30000,
      max: 50000,
    },
    duration: 30,
    image: "/images/services/nails/nails.jpg",
  },
  {
    id: "hand-foot-cleaning",
    name: {
      en: "Hand/Foot Cleaning (Làm Sạch Da)",
      vi: "Làm Sạch Da Tay/Chân",
    },
    category: "nails",
    description: {
      en: "Thorough cleaning and exfoliation of hands or feet to remove dead skin and prepare for treatments.",
      vi: "Làm sạch và tẩy tế bào chết kỹ lưỡng cho tay hoặc chân để loại bỏ da chết và chuẩn bị cho các liệu trình.",
    },
    price: {
      min: 30000,
      max: 40000,
    },
    duration: 30,
    image: "/images/services/nails/lamsach.jpg",
  },
  {
    id: "foot-scrub",
    name: {
      en: "Foot Scrub (Chà Gót Chân)",
      vi: "Chà Gót Chân",
    },
    category: "nails",
    description: {
      en: "Intensive treatment for rough, dry heels and feet. Removes calluses and leaves skin soft and smooth.",
      vi: "Điều trị chuyên sâu cho gót chân và bàn chân khô ráp. Loại bỏ chai sần và để lại làn da mềm mại, mịn màng.",
    },
    price: {
      min: 100000,
    },
    duration: 45,
    image: "/images/services/nails/lamsach.jpg",
  },
  {
    id: "mens-service",
    name: {
      en: "Men's Service (Dịch Vụ Cho Nam)",
      vi: "Dịch Vụ Cho Nam",
    },
    category: "nails",
    description: {
      en: "Complete nail care package designed specifically for men, including hand/foot cleaning, nail trimming, and moisturizing.",
      vi: "Gói chăm sóc móng hoàn chỉnh được thiết kế đặc biệt cho nam giới, bao gồm làm sạch tay/chân, cắt móng và dưỡng ẩm.",
    },
    price: {
      min: 200000,
    },
    duration: 60,
    image: "/images/services/nails/lamsach.jpg",
  },
];
