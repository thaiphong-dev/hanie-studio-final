import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import AutorenewIcon from "@mui/icons-material/Autorenew"; // or LoopIcon

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const { theme } = useTheme();
  const [logo, setLogo] = useState("/hanie-light.png");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setLogo(theme === "light" ? "/hanie-light.png" : "/hanie-dark.png");

    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [theme]);

  useEffect(() => {
    if (isMounted) {
      setLogo(theme === "light" ? "/hanie-light.png" : "/hanie-dark.png");
    } else {
      setIsMounted(true);
    }
  }, [theme, isMounted]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col items-center"
          >
            <div className="relative h-32 w-32 md:h-40 md:w-40">
              <Image
                src={logo}
                alt="Hanie Studio"
                fill
                className="object-contain"
                priority
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-8 flex items-center gap-2"
            >
              <AutorenewIcon className="h-5 w-5 animate-spin text-accent" />
              <span className="text-lg font-medium text-muted-foreground">
                Loading...
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
