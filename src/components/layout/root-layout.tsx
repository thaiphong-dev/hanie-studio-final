import { Toaster } from "sonner";
import { QueryClientProvider } from "../providers/query-client-provider";
import { ThemeProvider } from "../providers/theme-provider";
import { AuthWatcher } from "../tokenWatcher";
import { SiteFooter } from "./site-footer";
import SiteHeader from "./site-header";
import { SplashScreen } from "../splash-screen";
import MobileMenuFooter from "./mobile-menu-footer";

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <ThemeProvider>
        <QueryClientProvider>
          <AuthWatcher />
          <SiteHeader />
          <main className="flex-1 pb-20 md:pb-0">
            {children}
          </main>
          <SiteFooter />
          
          {/* Mobile Menu Footer - Only visible on mobile and tablet */}
          <div className="md:hidden">
            <MobileMenuFooter />
          </div>
        </QueryClientProvider>
        <Toaster />
        {/* <ChatBubble /> */}
        {/* <ScrollToTop /> */}
        <SplashScreen />
      </ThemeProvider>
    </div>
  );
}
