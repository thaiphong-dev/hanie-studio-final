import Link from "next/link";
import Image from "next/image";
import {
  Facebook as FacebookIcon,
  Instagram as InstagramIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  LocationOn as LocationOnIcon,
  AccessTime as AccessTimeIcon,
} from "@mui/icons-material";
import { useStore } from "@/stores/useStore";
import { translations } from "@/lib/utils";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";

export function SiteFooter() {
  const { language } = useStore() as { language: "en" | "vi" };
  const t = translations.common;
  const { theme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);
  const [logo, setLogo] = useState("/logo.png");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      setLogo(theme === "light" ? "/logo.png" : "/hanie-logo2.png");
    }
  }, [theme, isMounted]);

  return (
    <footer className="bg-[#292524] text-white pt-16">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="relative mb-6">
              <Image
                src={logo}
                alt="Hanie Studio"
                width={90}
                height={0}
                className="object-contain object-left"
              />
            </div>
            <p className="mb-6">
              {language === "en"
                ? "Professional beauty services in Quy Nhon since 2020. Specializing in eyelash extensions, nail art, and eyebrow styling."
                : "Dịch vụ làm đẹp cao chuyên nghiệp tại Quy Nhơn từ năm 2020. Chuyên về nối mi, nghệ thuật móng và tạo dáng chân mày."}
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=100063974622254"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-foreground/10 hover:bg-primary-foreground/20 p-2 rounded-full transition-colors"
              >
                <FacebookIcon sx={{ fontSize: 18 }} />
                <span className="sr-only">Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/hanie_nail09"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-foreground/10 hover:bg-primary-foreground/20 p-2 rounded-full transition-colors"
              >
                <InstagramIcon sx={{ fontSize: 18 }} />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="tel:+84967273066"
                className="bg-primary-foreground/10 hover:bg-primary-foreground/20 p-2 rounded-full transition-colors"
              >
                <PhoneIcon sx={{ fontSize: 18 }} />
                <span className="sr-only">Phone</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">
              {language === "en" ? "Quick Links" : "Liên Kết Nhanh"}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="transition-colors hover:text-accent">
                  {t.home[language]}
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-accent"
                >
                  {t.services[language]}
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="transition-colors hover:text-accent"
                >
                  {t.gallery[language]}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-accent"
                >
                  {t.about[language]}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-accent"
                >
                  {t.contact[language]}
                </Link>
              </li>
              <li>
                <Link
                  href="/booking"
                  className="transition-colors hover:text-accent"
                >
                  {language === "en" ? "Book Appointment" : "Đặt Lịch Hẹn"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">
              {t.services[language]}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/services?category=eyelash"
                  className="transition-colors hover:text-accent"
                >
                  {t.eyelashExtensions[language]}
                </Link>
              </li>
              <li>
                <Link
                  href="/services?category=nails"
                  className="transition-colors hover:text-accent"
                >
                  {t.nailServices[language]}
                </Link>
              </li>
              <li>
                <Link
                  href="/services?category=eyebrow"
                  className="transition-colors hover:text-accent"
                >
                  {t.eyebrowStyling[language]}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">
              {language === "en" ? "Contact Us" : "Liên Hệ"}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <LocationOnIcon
                  sx={{ fontSize: 18 }}
                  className="mt-0.5 flex-shrink-0"
                />
                <span>55 Nguyen Nhac, Quy Nhon, Binh Dinh</span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon sx={{ fontSize: 18 }} className="flex-shrink-0" />
                <a
                  href="tel:+84967273066"
                  className="transition-colors hover:text-accent"
                >
                  0967.273.066
                </a>
              </li>
              <li className="flex items-center gap-3">
                <EmailIcon sx={{ fontSize: 18 }} className="flex-shrink-0" />
                <a
                  href="mailto:info@haniestudio.com"
                  className="transition-colors hover:text-accent"
                >
                  info@haniestudio.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <AccessTimeIcon
                  sx={{ fontSize: 18 }}
                  className="mt-0.5 flex-shrink-0"
                />
                <div>
                  <p>
                    {language === "en"
                      ? "Mon - Sun: 8:00 AM - 7:00 PM"
                      : "Thứ 2 - Chủ nhật: 8:00 - 19:00"}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/20 text-center text-primary-foreground/60 text-sm">
          <p>
            &copy; {new Date().getFullYear()} Hanie Studio.{" "}
            {language === "en"
              ? "All rights reserved."
              : "Tất cả các quyền được bảo lưu."}
          </p>
        </div>
      </div>
    </footer>
  );
}
