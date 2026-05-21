"use client";

import { 
  Sidebar, SidebarContent, SidebarHeader, 
  SidebarMenu, SidebarMenuItem, SidebarMenuButton, 
  SidebarFooter, SidebarGroup, SidebarGroupContent, 
  SidebarGroupLabel 
} from "@/components/ui/sidebar"
import { 
  LayoutDashboard, Users, Mail, 
  MessageSquare, Calendar, Settings, 
  Zap, Compass, Rocket, BrainCircuit
} from "lucide-react"
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export function AppSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { label: "Dashboard", icon: LayoutDashboard, href: "/", group: "Overview" },
    { label: "Campaigns", icon: Rocket, href: "/campaigns", group: "Overview" },
    { label: "Prospecting", icon: Compass, href: "/prospecting", group: "Autonomous AI" },
    { label: "Leads CRM", icon: Users, href: "/leads", group: "Autonomous AI" },
    { label: "AI Inbox", icon: MessageSquare, href: "/inbox", group: "Autonomous AI" },
    { label: "Meetings", icon: Calendar, href: "/meetings", group: "Autonomous AI" },
  ];

  return (
    <Sidebar variant="sidebar" className="border-r border-white/5 bg-[#030712]/50 backdrop-blur-3xl overflow-hidden">
      <SidebarHeader className="p-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 font-black text-2xl tracking-tighter"
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-primary/40 rounded-xl blur-lg animate-pulse" />
            <div className="relative bg-primary p-2 rounded-xl border border-white/20 shadow-lg">
              <Zap className="h-5 w-5 text-white" />
            </div>
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            LeadFlow<span className="text-primary">AI</span>
          </span>
        </motion.div>
      </SidebarHeader>

      <SidebarContent className="px-4 space-y-8">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 mb-4 px-2">
            Operations
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              {menuItems.filter(i => i.group === "Overview").map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    tooltip={item.label}
                    className={`h-12 rounded-xl transition-all duration-300 px-4 group ${
                      pathname === item.href 
                      ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_20px_rgba(var(--primary),0.1)]" 
                      : "text-muted-foreground hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <a href={item.href} className="flex items-center gap-3">
                      <item.icon className={`h-5 w-5 transition-transform group-hover:scale-110 ${pathname === item.href ? "text-primary" : "text-muted-foreground"}`} />
                      <span className="font-bold text-sm tracking-tight">{item.label}</span>
                      {pathname === item.href && (
                        <motion.div 
                          layoutId="active-pill"
                          className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(var(--primary),1)]"
                        />
                      )}
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 mb-4 px-2">
            Autonomous Fleet
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              {menuItems.filter(i => i.group === "Autonomous AI").map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    tooltip={item.label}
                    className={`h-12 rounded-xl transition-all duration-300 px-4 group ${
                      pathname === item.href 
                      ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_20px_rgba(var(--primary),0.1)]" 
                      : "text-muted-foreground hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <a href={item.href} className="flex items-center gap-3">
                      <item.icon className={`h-5 w-5 transition-transform group-hover:scale-110 ${pathname === item.href ? "text-primary" : "text-muted-foreground"}`} />
                      <span className="font-bold text-sm tracking-tight">{item.label}</span>
                      {pathname === item.href && (
                        <motion.div 
                          layoutId="active-pill-fleet"
                          className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(var(--primary),1)]"
                        />
                      )}
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-6">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              asChild 
              isActive={pathname === "/settings"}
              className={`h-12 rounded-xl transition-all duration-300 px-4 group ${
                pathname === "/settings" 
                ? "bg-primary/10 text-primary border border-primary/20" 
                : "text-muted-foreground hover:bg-white/5 hover:text-white"
              }`}
            >
              <a href="/settings" className="flex items-center gap-3">
                <Settings className="h-5 w-5" />
                <span className="font-bold text-sm">System Settings</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        
        {/* Agent Status Badge */}
        <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
          <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70">System Online</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

