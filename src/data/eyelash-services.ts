import type { Service } from "@/types";

export const eyelashServices: Service[] = [
  {
    id: "baby-lashes",
    name: {
      en: "Baby Lashes",
      vi: "Baby Lashes",
    },
    category: "eyelash",
    description: {
      en: "Nhẹ mắt, độ bền cao, phù hợp với học sinh hoặc gu tự nhiên",
      vi: "Nhẹ mắt, độ bền cao, phù hợp với học sinh hoặc gu tự nhiên",
    },
    price: {
      min: 200000,
      max: 250000,
    },
    duration: 90,
    image: "/images/services/eyelash/babylash.jpg",
    popular: true,
  },
  {
    id: "kylie-lashes",
    name: {
      en: "Kylie Lashes",
      vi: "Kylie Lashes",
    },
    category: "eyelash",
    description: {
      en: "Có trụ, dễ chăm, độ bền trung bình.",
      vi: "Có trụ, dễ chăm, độ bền trung bình",
    },
    price: {
      min: 200000,
      max: 250000,
    },
    duration: 90,
    image: "/images/services/eyelash/kylielash.jpg",
  },
  {
    id: "ulzzang",
    name: {
      en: "Ulzzang",
      vi: "Ulzzang",
    },
    category: "eyelash",
    description: {
      en: "Có trụ, lên hình rõ mi, khó chăm sóc cho những ai mới nối mi, độ bền thấp.",
      vi: "Có trụ, lên hình rõ mi, khó chăm sóc cho những ai mới nối mi, độ bền thấp.",
    },
    price: {
      min: 200000,
      max: 250000,
    },
    duration: 90,
    image: "/images/services/eyelash/ulzzang.jpg",
  },
  {
    id: "anime-lashes",
    name: {
      en: "Anime Lashes",
      vi: "Anime Lashes",
    },
    category: "eyelash",
    description: {
      en: "Có trụ, lên ảnh rõ mi xinh, khoa chăm, độ bền thấp.",
      vi: "Có trụ, lên ảnh rõ mi xinh, khoa chăm, độ bền thấp.",
    },
    price: {
      min: 220000,
      max: 280000,
    },
    duration: 100,
    image: "/images/services/eyelash/animelash.jpg",
  },
  {
    id: "fish-eyes",
    name: {
      en: "Fish Eyes",
      vi: "Fish Eyes",
    },
    category: "eyelash",
    description: {
      en: "Form dài đuôi, khắc phục khuyết điểm mắt to, lồi, dễ chăm sóc, độ bền cao.",
      vi: "Form dài đuôi, khắc phục khuyết điểm mắt to, lồi, dễ chăm sóc, độ bền cao.",
    },
    price: {
      min: 250000,
      max: 300000,
    },
    duration: 120,
    image: "/images/services/eyelash/fisheye.jpg",
    popular: true,
  },
  {
    id: "douyin-design",
    name: {
      en: "Douyin Design",
      vi: "Douyin Design",
    },
    category: "eyelash",
    description: {
      en: "Nhấn đuôi lài, dễ ứng dụng cho khách mắt mí lót, 1 mí, dễ chăm, độ bền trung bình.",
      vi: "Nhấn đuôi lài, dễ ứng dụng cho khách mắt mí lót, 1 mí, dễ chăm, độ bền trung bình.",
    },
    price: {
      min: 250000,
      max: 300000,
    },
    duration: 120,
    image: "/images/services/eyelash/douyin.jpg",
  },
];
