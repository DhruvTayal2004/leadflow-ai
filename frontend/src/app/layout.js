import "./globals.css";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarTrigger } from "@/components/ui/sidebar";
import AuthProvider from "@/components/providers/AuthProvider";

const inter = { className: "" };

export const metadata = {
  title: "LeadFlow AI - Autonomous Sales OS",
  description: "AI-powered B2B lead generation and outreach",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen bg-[#030712] text-foreground antialiased selection:bg-primary/30 overflow-hidden`}>
        {/* Ambient Background Blobs */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <AuthProvider>
          <TooltipProvider>
            <SidebarProvider>
              <AppSidebar />
              <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
                {/* Glass Header */}
                <header className="h-20 flex items-center border-b border-white/5 bg-[#030712]/40 backdrop-blur-xl px-8 shrink-0 z-50">
                  <SidebarTrigger className="h-10 w-10 hover:bg-white/5 rounded-xl transition-colors" />
                  
                  <div className="ml-auto flex items-center gap-6">
                    <div className="hidden md:flex flex-col items-end">
                      <span className="text-sm font-bold tracking-tight">John Doe</span>
                      <span className="text-[10px] font-black text-primary uppercase tracking-widest">Enterprise Plan</span>
                    </div>
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary to-accent p-[1px] shadow-lg shadow-primary/20">
                      <div className="h-full w-full rounded-[15px] bg-[#030712] flex items-center justify-center text-sm font-black">
                        JD
                      </div>
                    </div>
                  </div>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto relative z-10 custom-scrollbar">
                  {children}
                </div>
              </main>
            </SidebarProvider>
          </TooltipProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

