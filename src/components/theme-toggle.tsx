import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

// Import MUI Icons
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { Button } from "@mui/material";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <Button
      variant="outlined"
      size="medium"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? (
        <LightModeIcon sx={{ fontSize: "1.2rem" }} />
      ) : (
        <DarkModeIcon sx={{ fontSize: "1.2rem" }} />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
