import { useStore } from "@/stores/useStore";
import { IconButton } from "@mui/material";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function LanguageSwitcher() {
  const { language, setLanguage } = useStore();
  const pathname = usePathname();
  const isScrolled = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      isScrolled.current = window.scrollY > 10;
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "vi" : "en");
  };

  return (
    <IconButton
      size="small"
      onClick={toggleLanguage}
      className={`font-medium transition-colors text-foreground  ${
        !isScrolled.current && pathname === "/" ? "" : ""
      }`}
    >
      {language === "en" ? "VI" : "EN"}
    </IconButton>
  );
}
