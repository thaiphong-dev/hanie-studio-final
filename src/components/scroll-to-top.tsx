import { useState, useEffect } from "react";
import { useStore } from "@/stores/useStore";
import Button from "@mui/material/IconButton";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { language } = useStore();

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Button
      onClick={scrollToTop}
      aria-label={language === "en" ? "Scroll to top" : "Cuộn lên đầu trang"}
      className={`fixed bottom-24 right-6 z-40 bg-accent hover:bg-accent/90 text-white rounded-full shadow-lg transition-all duration-300 ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-10 pointer-events-none"
      }`}
      size="large"
    >
      <KeyboardArrowUpIcon fontSize="medium" />
    </Button>
  );
}
