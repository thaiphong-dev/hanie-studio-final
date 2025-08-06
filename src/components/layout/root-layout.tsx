import { QueryClientProvider } from "@/components/providers/query-client-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import SiteHeader from "./site-header";
import { SiteFooter } from "./site-footer";
import { Toaster } from "sonner";
import { SplashScreen } from "../splash-screen";
import MobileMenuFooter from "./mobile-menu-footer";
import { ChatBubble } from "../chat-bubble";
import { AuthWatcher } from "../tokenWatcher";

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <QueryClientProvider>
        <AuthWatcher />
        <SiteHeader />
        <main className="min-h-screen bg-background text-foreground">
          {children}
        </main>
        <SiteFooter />

        {/* Mobile Menu Footer - Only visible on mobile and tablet */}
        <div className="md:hidden">
          <MobileMenuFooter />
        </div>

        {/* Chat Bubble - Visible on all devices */}
        <ChatBubble />
      </QueryClientProvider>
      <Toaster />
      <SplashScreen />
    </ThemeProvider>
  );
}
