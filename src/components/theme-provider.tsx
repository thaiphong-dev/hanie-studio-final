import * as React from "react";
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
} from "next-themes";
import {
  ThemeProvider as MUIThemeProvider,
  createTheme,
} from "@mui/material/styles";

// Create MUI theme with accent color
const theme = createTheme({
  typography: {
    fontFamily: "var(--font-merienda)",
    h1: {
      fontFamily: "var(--font-merienda)",
    },
    h2: {
      fontFamily: "var(--font-merienda)",
    },
    h3: {
      fontFamily: "var(--font-merienda)",
    },
    h4: {
      fontFamily: "var(--font-merienda)",
    },
    h5: {
      fontFamily: "var(--font-merienda)",
    },
    h6: {
      fontFamily: "var(--font-merienda)",
    },
    subtitle1: {
      fontFamily: "var(--font-merienda)",
    },
    subtitle2: {
      fontFamily: "var(--font-merienda)",
    },
    body1: {
      fontFamily: "var(--font-merienda)",
    },
    body2: {
      fontFamily: "var(--font-merienda)",
    },
    button: {
      fontFamily: "var(--font-merienda)",
      textTransform: "none",
    },
  },
  palette: {
    primary: {
      main: "hsl(var(--accent))",
      light: "hsl(var(--accent))",
      dark: "hsl(var(--accent))",
      contrastText: "hsl(var(--accent-foreground))",
    },
    secondary: {
      main: "hsl(var(--secondary))",
      light: "hsl(var(--secondary))",
      dark: "hsl(var(--secondary))",
      contrastText: "hsl(var(--secondary-foreground))",
    },
    background: {
      default: "hsl(var(--background))",
      paper: "hsl(var(--background))",
    },
    text: {
      primary: "hsl(var(--foreground))",
      secondary: "hsl(var(--muted-foreground))",
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableRipple: true,
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          textTransform: "none",
          fontFamily: "var(--font-merienda)",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "hsl(var(--background))",
          color: "hsl(var(--foreground))",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "hsl(var(--background))",
          color: "hsl(var(--foreground))",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "hsl(var(--background))",
          color: "hsl(var(--foreground))",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: "hsl(var(--background))",
          color: "hsl(var(--foreground))",
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: "hsl(var(--background))",
          color: "hsl(var(--foreground))",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            fontFamily: "var(--font-merienda)",
            "& fieldset": {
              borderColor: "hsl(var(--border))",
            },
            "&:hover fieldset": {
              borderColor: "hsl(var(--accent))",
            },
            "&.Mui-focused fieldset": {
              borderColor: "hsl(var(--accent))",
            },
          },
          "& .MuiInputLabel-root": {
            fontFamily: "var(--font-merienda)",
            color: "hsl(var(--muted-foreground))",
            "&.Mui-focused": {
              color: "hsl(var(--accent))",
            },
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontFamily: "var(--font-merienda)",
          color: "hsl(var(--muted-foreground))",
          "&.Mui-focused": {
            color: "hsl(var(--accent))",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          fontFamily: "var(--font-merienda)",
          color: "hsl(var(--foreground))",
          "& fieldset": {
            borderColor: "hsl(var(--border))",
          },
          "&:hover fieldset": {
            borderColor: "hsl(var(--accent))",
          },
          "&.Mui-focused fieldset": {
            borderColor: "hsl(var(--accent))",
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: "hsl(var(--border))",
          "&.Mui-checked": {
            color: "hsl(var(--accent))",
          },
        },
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: {
          color: "hsl(var(--border))",
          "&.Mui-checked": {
            color: "hsl(var(--accent))",
          },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        root: {
          "& .MuiSwitch-switchBase": {
            color: "hsl(var(--border))",
            "&.Mui-checked": {
              color: "hsl(var(--accent))",
              "& + .MuiSwitch-track": {
                backgroundColor: "hsl(var(--accent))",
              },
            },
          },
          "& .MuiSwitch-track": {
            backgroundColor: "hsl(var(--border))",
          },
        },
      },
    },
    MuiSlider: {
      styleOverrides: {
        root: {
          color: "hsl(var(--accent))",
        },
        thumb: {
          "&:hover, &.Mui-focusVisible": {
            boxShadow: "0 0 0 8px hsl(var(--accent) / 0.16)",
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: "hsl(var(--accent))",
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontFamily: "var(--font-merienda)",
          color: "hsl(var(--muted-foreground))",
          "&.Mui-selected": {
            color: "hsl(var(--accent))",
          },
        },
      },
    },
  },
});

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider {...props}>
      <MUIThemeProvider theme={theme}>{children}</MUIThemeProvider>
    </NextThemesProvider>
  );
}
