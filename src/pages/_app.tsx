import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { RootLayout } from "@/components/layout/root-layout";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@/components/theme-provider";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <CssBaseline />
      <RootLayout>
        <Component {...pageProps} />
      </RootLayout>
    </ThemeProvider>
  );
}
