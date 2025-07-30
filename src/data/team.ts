import type { TeamMember } from "@/types"

export const team: TeamMember[] = [
  {
    id: "1",
    name: "Hanie Tran",
    role: {
      en: "Founder & Master Technician",
      vi: "Người Sáng Lập & Kỹ Thuật Viên Chính",
    },
    bio: {
      en: "With over 8 years of experience in the beauty industry, Hanie founded the studio with a vision to provide premium beauty services with a personal touch. Her expertise in eyelash extensions and nail art has earned her a loyal clientele and industry recognition.",
      vi: "Với hơn 8 năm kinh nghiệm trong ngành làm đẹp, Hanie đã thành lập studio với tầm nhìn cung cấp dịch vụ làm đẹp cao cấp với phong cách cá nhân. Chuyên môn của cô trong lĩnh vực nối mi và nghệ thuật móng đã giúp cô có được một lượng khách hàng trung thành và sự công nhận trong ngành.",
    },
    image: "/images/team/hanie-tran.jpg",
    specialties: {
      en: ["Volume Lashes", "Nail Art", "Eyebrow Design"],
      vi: ["Mi Volume", "Nghệ Thuật Móng", "Thiết Kế Chân Mày"],
    },
  },
  {
    id: "2",
    name: "Lan Nguyen",
    role: {
      en: "Senior Lash Artist",
      vi: "Nghệ Nhân Mi Cao Cấp",
    },
    bio: {
      en: "Lan specializes in creating stunning, customized lash designs that enhance each client's unique eye shape. Her gentle technique and attention to detail ensure comfortable application and long-lasting results.",
      vi: "Lan chuyên tạo ra những thiết kế mi tuyệt đẹp, tùy chỉnh để tôn lên hình dáng mắt độc đáo của từng khách hàng. Kỹ thuật nhẹ nhàng và sự chú ý đến từng chi tiết của cô đảm bảo việc nối mi thoải mái và kết quả lâu dài.",
    },
    image: "/images/team/lan-nguyen.jpg",
    specialties: {
      en: ["Anime Lashes", "Volume Extensions", "Lash Lifts"],
      vi: ["Mi Anime", "Mi Volume", "Nâng Mi"],
    },
  },
  {
    id: "3",
    name: "Minh Pham",
    role: {
      en: "Nail Art Specialist",
      vi: "Chuyên Gia Nghệ Thuật Móng",
    },
    bio: {
      en: "Minh is known for her creative nail designs and flawless application. Her background in fine arts brings a unique perspective to her work, allowing her to create truly one-of-a-kind nail art for her clients.",
      vi: "Minh nổi tiếng với những thiết kế móng sáng tạo và ứng dụng hoàn hảo. Nền tảng mỹ thuật của cô mang đến một góc nhìn độc đáo cho công việc, cho phép cô tạo ra những tác phẩm nghệ thuật móng thực sự độc nhất cho khách hàng của mình.",
    },
    image: "/images/team/minh-pham.jpg",
    specialties: {
      en: ["3D Nail Art", "Gel Extensions", "Hand-painted Designs"],
      vi: ["Nghệ Thuật Móng 3D", "Nối Móng Gel", "Thiết Kế Vẽ Tay"],
    },
  },
  {
    id: "4",
    name: "Trang Le",
    role: {
      en: "Eyebrow Expert",
      vi: "Chuyên Gia Chân Mày",
    },
    bio: {
      en: "Trang has a gift for creating perfectly shaped eyebrows that complement each client's face. Her expertise in microblading and ombre techniques has transformed countless brows and boosted clients' confidence.",
      vi: "Trang có tài năng tạo ra những đường chân mày hoàn hảo phù hợp với khuôn mặt của từng khách hàng. Chuyên môn của cô trong kỹ thuật microblading và ombre đã biến đổi vô số chân mày và tăng cường sự tự tin cho khách hàng.",
    },
    image: "/images/team/trang-le.jpg",
    specialties: {
      en: ["Microblading", "Ombre Brows", "Eyebrow Lamination"],
      vi: ["Microblading", "Chân Mày Ombre", "Lamination Chân Mày"],
    },
  },
]

