import { Toaster } from "sonner";
import { QueryClientProvider } from "../providers/query-client-provider";
import { ThemeProvider } from "../theme-provider";
import { AuthWatcher } from "../tokenWatcher";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { SplashScreen } from "../splash-screen";

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem={false}
      >
        <QueryClientProvider>
          <AuthWatcher />
          <SiteHeader />
          {children}

          <SiteFooter />
        </QueryClientProvider>
        <Toaster />
        {/* <ChatBubble /> */}
        {/* <ScrollToTop /> */}
        <SplashScreen />
      </ThemeProvider>
    </div>
  );
}
