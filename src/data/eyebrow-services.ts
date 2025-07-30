import type { Service } from "@/types";

export const eyebrowServices: Service[] = [
  {
    id: "eyebrow-shaping",
    name: {
      en: "Eyebrow Shaping",
      vi: "Tạo Dáng Chân Mày",
    },
    category: "eyebrow",
    description: {
      en: "Precision shaping to create the perfect brow arch that complements your face shape and enhances your features.",
      vi: "Tạo dáng chính xác để tạo ra đường cong chân mày hoàn hảo phù hợp với khuôn mặt và làm nổi bật các đường nét của bạn.",
    },
    price: {
      min: 100000,
      max: 150000,
    },
    duration: 30,
    image: "/images/services/eyebrow/taodang.jpg",
    popular: true,
  },
  {
    id: "eyebrow-tinting",
    name: {
      en: "Eyebrow Tinting",
      vi: "Nhuộm Chân Mày",
    },
    category: "eyebrow",
    description: {
      en: "Semi-permanent color applied to brows to enhance shape, define sparse areas, and create a fuller appearance.",
      vi: "Màu bán vĩnh viễn được áp dụng cho chân mày để tăng cường hình dáng, xác định các khu vực thưa thớt và tạo vẻ ngoài đầy đặn hơn.",
    },
    price: {
      min: 150000,
      max: 200000,
    },
    duration: 45,
    image: "/images/services/eyebrow/nhuom.jfif",
  },
  {
    id: "eyebrow-lamination",
    name: {
      en: "Eyebrow Lamination",
      vi: "Lamination Chân Mày",
    },
    category: "eyebrow",
    description: {
      en: "Innovative treatment that straightens and sets brow hairs in place for a fuller, more defined look that lasts for weeks.",
      vi: "Phương pháp điều trị sáng tạo giúp làm thẳng và cố định lông mày tại chỗ để có vẻ ngoài đầy đặn, rõ ràng hơn kéo dài trong nhiều tuần.",
    },
    price: {
      min: 300000,
      max: 400000,
    },
    duration: 60,
    image: "/images/services/eyebrow/taodang.jpg",

    popular: true,
  },
  {
    id: "microblading",
    name: {
      en: "Microblading",
      vi: "Microblading",
    },
    category: "eyebrow",
    description: {
      en: "Semi-permanent technique that creates hair-like strokes for naturally fuller brows. Perfect for sparse or over-plucked eyebrows.",
      vi: "Kỹ thuật bán vĩnh viễn tạo ra các nét giống như lông mày tự nhiên đầy đặn hơn. Hoàn hảo cho lông mày thưa hoặc nhổ quá nhiều.",
    },
    price: {
      min: 1500000,
      max: 2500000,
    },
    duration: 120,
    image: "/images/services/eyebrow/taodang.jpg",
  },
  {
    id: "ombre-brows",
    name: {
      en: "Ombre Brows",
      vi: "Chân Mày Ombre",
    },
    category: "eyebrow",
    description: {
      en: "Semi-permanent technique that creates a soft, powdered effect similar to perfectly applied brow powder.",
      vi: "Kỹ thuật bán vĩnh viễn tạo hiệu ứng mềm mại, phấn giống như phấn chân mày được áp dụng hoàn hảo.",
    },
    price: {
      min: 1800000,
      max: 2800000,
    },
    duration: 120,
    image: "/images/services/eyebrow/taodang.jpg",

    popular: true,
  },
  {
    id: "combo-brows",
    name: {
      en: "Combo Brows",
      vi: "Chân Mày Combo",
    },
    category: "eyebrow",
    description: {
      en: "The best of both worlds: combines microblading and ombre techniques for the most natural, dimensional brow enhancement.",
      vi: "Sự kết hợp tuyệt vời: kết hợp kỹ thuật microblading và ombre để tạo ra chân mày tự nhiên, đa chiều nhất.",
    },
    price: {
      min: 2000000,
      max: 3000000,
    },
    duration: 150,
    image: "/images/services/eyebrow/taodang.jpg",
  },
  {
    id: "henna-brows",
    name: {
      en: "Henna Brows",
      vi: "Chân Mày Henna",
    },
    category: "eyebrow",
    description: {
      en: "Natural plant-based dye that tints both the hair and skin for a fuller look that lasts longer than traditional tinting.",
      vi: "Thuốc nhuộm tự nhiên từ thực vật nhuộm cả tóc và da để có vẻ ngoài đầy đặn hơn, bền lâu hơn so với nhuộm truyền thống.",
    },
    price: {
      min: 200000,
      max: 300000,
    },
    duration: 45,
    image: "/images/services/eyebrow/taodang.jpg",
  },
  {
    id: "eyebrow-threading",
    name: {
      en: "Eyebrow Threading",
      vi: "Nhổ Chân Mày Bằng Chỉ",
    },
    category: "eyebrow",
    description: {
      en: "Ancient hair removal technique that creates precise, clean lines without irritating the skin. Perfect for sensitive skin types.",
      vi: "Kỹ thuật tẩy lông cổ xưa tạo ra đường nét chính xác, sạch sẽ mà không gây kích ứng da. Hoàn hảo cho làn da nhạy cảm.",
    },
    price: {
      min: 80000,
      max: 120000,
    },
    duration: 20,
    image: "/images/services/eyebrow/taodang.jpg",
  },
  {
    id: "eyebrow-waxing",
    name: {
      en: "Eyebrow Waxing",
      vi: "Wax Chân Mày",
    },
    category: "eyebrow",
    description: {
      en: "Quick and effective hair removal that creates clean, defined brow shapes with longer-lasting results.",
      vi: "Tẩy lông nhanh chóng và hiệu quả tạo ra hình dáng chân mày sạch sẽ, rõ ràng với kết quả lâu dài hơn.",
    },
    price: {
      min: 80000,
      max: 120000,
    },
    duration: 20,
    image: "/images/services/eyebrow/taodang.jpg",
  },
  {
    id: "brow-touch-up",
    name: {
      en: "Brow Touch-Up",
      vi: "Chỉnh Sửa Chân Mày",
    },
    category: "eyebrow",
    description: {
      en: "Maintenance service to refresh your brow shape and remove any stray hairs between full shaping appointments.",
      vi: "Dịch vụ bảo dưỡng để làm mới hình dáng chân mày và loại bỏ bất kỳ sợi lông thừa nào giữa các lần tạo dáng đầy đủ.",
    },
    price: {
      min: 50000,
      max: 80000,
    },
    duration: 15,
    image: "/images/services/eyebrow/taodang.jpg",
  },
];
