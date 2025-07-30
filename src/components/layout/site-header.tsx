/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import PhoneIcon from "@mui/icons-material/Phone";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { useStore } from "@/stores/useStore";
import { translations } from "@/lib/utils";
import { useLogout } from "@/hooks/useAuth";
import useDisableScroll from "@/hooks/useDisableScroll";
import { useTheme } from "next-themes";
import { useAuth } from "@/stores/authStore";
import { useRouter } from "next/router";
import { usePathname } from "next/navigation";
import { Button } from "@/components/common/button";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);
  const [logo, setLogo] = useState("/hanie-light.png");

  const { mobileMenuOpen, setMobileMenuOpen, language } = useStore() as {
    mobileMenuOpen: boolean;
    setMobileMenuOpen: (open: boolean) => void;
    language: "en" | "vi";
  };
  const { user } = useAuth();
  const { mutateAsync: logout } = useLogout();
  const t = translations.common;

  const navigation = [
    { name: t.home[language], href: "/" },
    { name: t.services[language], href: "/services" },
    { name: t.gallery[language], href: "/gallery" },
    { name: t.about[language], href: "/about" },
    { name: t.contact[language], href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial scroll position
    setIsMounted(true);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMounted) {
      setLogo(theme === "light" ? "/hanie-light.png" : "/hanie-dark.png");
    }
  }, [theme, isMounted]);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    router.push("/");
  };
  useDisableScroll(!!mobileMenuOpen);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-fit w-full transition-all backdrop-blur-sm shadow-sm duration-300 bg-background text-foreground text-sm md:text-[16px]`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between">
          <Link href="/" className="relative z-10">
            <div className="relative ">
              <Image
                src={logo}
                alt="Hanie Studio"
                width={90}
                height={0}
                className={`object-contain object-left `}
              />
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={` font-medium transition-colors hover:text-accent ${
                  pathname === item.href ? "text-accent" : "text-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />
            <LanguageSwitcher />
            <a
              href="tel:+84967273066"
              className={`flex items-center gap-2  font-medium hover:text-accent transition-colors text-foreground`}
            >
              <PhoneIcon fontSize="small" />
              <span>0967.273.066</span>
            </a>

            {isMounted &&
              (user ? (
                <div className="flex items-center gap-2">
                  <Button variant="outlined" size="small">
                    <Link href={user.role === "admin" ? "/admin" : "/me"}>
                      {user.role === "admin"
                        ? language === "en"
                          ? "Dashboard"
                          : "Quản trị"
                        : language === "en"
                        ? "My Account"
                        : "Tài khoản"}
                    </Link>
                  </Button>
                  <Button variant="default" size="small">
                    <Link href="/booking">{t.bookNow[language]}</Link>
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Button variant="outlined" size="small">
                    <Link href="/login">
                      {language === "en" ? "Login" : "Đăng nhập"}
                    </Link>
                  </Button>
                  <Button variant="default" size="small">
                    <Link href="/booking">{t.bookNow[language]}</Link>
                  </Button>
                </div>
              ))}
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              className={`relative z-10 text-foreground`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <CloseIcon fontSize="medium" />
              ) : (
                <MenuIcon fontSize="medium" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="min-h-screen">
          <div className="flex flex-col h-full  px-6">
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex flex-col items-center gap-8">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`text-lg font-medium transition-colors hover:text-accent ${
                      pathname === item.href ? "text-accent" : "text-foreground"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="flex items-center gap-4 mt-4">
                  <LanguageSwitcher />
                </div>

                {isMounted &&
                  (user ? (
                    <div className="flex flex-col w-full gap-3 mt-4">
                      <Button
                        variant="outlined"
                        size="large"
                        className="w-full"
                      >
                        <Link
                          href={user.role === "admin" ? "/admin" : "/me"}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {user.role === "admin"
                            ? language === "en"
                              ? "Dashboard"
                              : "Quản trị"
                            : language === "en"
                            ? "My Account"
                            : "Tài khoản"}
                        </Link>
                      </Button>
                      <Button variant="default" size="large" className="w-full">
                        <Link
                          href="/booking"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {t.bookNow[language]}
                        </Link>
                      </Button>
                      <Button
                        variant="outlined"
                        size="large"
                        className="w-full mt-2"
                        onClick={handleLogout}
                      >
                        {language === "en" ? "Logout" : "Đăng xuất"}
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col w-full gap-3 mt-4">
                      <Button
                        variant="outlined"
                        size="large"
                        className="w-full"
                      >
                        <Link
                          href="/login"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {language === "en" ? "Login" : "Đăng nhập"}
                        </Link>
                      </Button>
                      <Button variant="default" size="large" className="w-full">
                        <Link
                          href="/register"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {language === "en" ? "Register" : "Đăng ký"}
                        </Link>
                      </Button>
                      <Button
                        variant="default"
                        size="large"
                        className="w-full mt-2"
                      >
                        <Link
                          href="/booking"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {t.bookNow[language]}
                        </Link>
                      </Button>
                    </div>
                  ))}
              </div>
            </div>

            <div className="mt-auto">
              <div className="flex justify-center gap-6 pt-6 border-t ">
                <a
                  href="https://www.facebook.com/profile.php?id=100063974622254"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-accent transition-colors flex items-center"
                >
                  <FacebookIcon fontSize="small" />
                  <span className="sr-only">Facebook</span>
                </a>
                <a
                  href="https://www.instagram.com/hanie_nail09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-accent transition-colors flex items-center"
                >
                  <InstagramIcon fontSize="small" />
                  <span className="sr-only">Instagram</span>
                </a>
                <a
                  href="tel:+84967273066"
                  className="text-foreground hover:text-accent transition-colors flex items-center"
                >
                  <PhoneIcon fontSize="small" />
                  <span className="sr-only">Phone</span>
                </a>
              </div>
              <div className="text-center mt-6 text-sm text-muted-foreground">
                <p>55 Nguyen Nhac, Quy Nhon</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
