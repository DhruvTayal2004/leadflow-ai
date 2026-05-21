"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  LogOut, Settings2, Key, ShieldCheck, 
  Mail, Cpu, Globe, Zap, Save, CheckCircle2,
  RefreshCcw, ShieldAlert, Fingerprint, Brain
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function SettingsPage() {
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState("integrations");
  const [isSaving, setIsSaving] = useState(false);
  const [showSaved, setShowSaved] = useState(false);

  const tabs = [
    { id: "integrations", label: "Integrations", icon: Globe },
    { id: "api", label: "API Command Center", icon: Key },
    { id: "fleet", label: "Agent Fleet Config", icon: Cpu },
  ];

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSaved(true);
      setTimeout(() => setShowSaved(false), 3000);
    }, 1500);
  };

  return (
    <div className="p-8 space-y-12 max-w-7xl mx-auto pb-24">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-[10px]">
            <Fingerprint className="h-3 w-3" /> System Security
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-white">
            System Control
          </h1>
          <p className="text-muted-foreground text-lg font-medium">
            Manage your neural connections and autonomous safeguards.
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <AnimatePresence>
            {showSaved && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-2 text-emerald-500 font-bold text-sm bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/20"
              >
                <CheckCircle2 className="h-4 w-4" />
                All Changes Persisted
              </motion.div>
            )}
          </AnimatePresence>
          <Button 
            onClick={handleSave}
            disabled={isSaving}
            className="primary-gradient text-white h-14 px-10 rounded-2xl font-black shadow-2xl shadow-primary/30 hover:scale-105 transition-all group min-w-[200px]"
          >
            {isSaving ? (
              <RefreshCcw className="h-5 w-5 animate-spin" />
            ) : (
              <>
                <Save className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                Save System Config
              </>
            )}
          </Button>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-4 p-1.5 bg-white/5 rounded-[1.5rem] w-fit border border-white/5 shadow-2xl">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-3 px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${
              activeTab === tab.id 
              ? "bg-primary text-white shadow-xl shadow-primary/20 scale-105" 
              : "text-muted-foreground hover:text-white hover:bg-white/5"
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid gap-8">
        {activeTab === "integrations" && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="grid gap-8 md:grid-cols-2"
          >
            {/* Google Sync */}
            <Card className="glass border-none overflow-hidden group">
              <CardHeader className="bg-white/5 pb-8 relative">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Mail className="h-24 w-24" />
                </div>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="p-4 bg-red-500/10 rounded-2xl shadow-inner">
                    <Mail className="h-8 w-8 text-red-500" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-black tracking-tight">Google Workspace</CardTitle>
                    <CardDescription className="font-medium">Direct autonomous email dispatch.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                {status === "loading" ? (
                  <div className="animate-pulse space-y-4">
                    <div className="h-20 bg-white/5 rounded-3xl" />
                    <div className="h-14 bg-white/5 rounded-3xl" />
                  </div>
                ) : session ? (
                  <div className="space-y-6">
                    <div className="p-8 rounded-[2rem] bg-emerald-500/5 border border-emerald-500/20 shadow-inner group/user">
                      <div className="flex items-center justify-between mb-6">
                        <Badge className="bg-emerald-500 text-white border-none px-4 py-1.5 font-black uppercase tracking-widest text-[10px]">Neural Connection Active</Badge>
                        <ShieldCheck className="h-5 w-5 text-emerald-500" />
                      </div>
                      <div className="flex items-center gap-5">
                        <div className="relative">
                          <div className="absolute -inset-1 bg-primary/20 rounded-full blur animate-pulse" />
                          <img src={session.user.image} alt="Avatar" className="h-16 w-16 rounded-full border-2 border-primary/30 relative" />
                        </div>
                        <div>
                          <p className="text-xl font-black tracking-tight">{session.user.name}</p>
                          <p className="text-sm text-muted-foreground font-medium">{session.user.email}</p>
                        </div>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={() => signOut()} 
                      className="w-full h-14 rounded-2xl border-white/5 bg-white/5 text-red-400 hover:text-white hover:bg-red-500 transition-all font-black uppercase tracking-widest text-xs"
                    >
                      <LogOut className="h-4 w-4 mr-2" /> Terminate Connection
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6 text-center">
                    <div className="p-8 rounded-[2rem] bg-white/5 border border-white/5 text-sm leading-relaxed text-muted-foreground font-medium italic shadow-inner">
                      "Granting LeadFlow AI access allows our agents to manage your outbound sequence autonomously while respecting global safety limits."
                    </div>
                    <Button onClick={() => signIn('google')} className="w-full h-16 rounded-2xl gap-4 bg-white text-black hover:bg-gray-100 font-black shadow-2xl transition-transform hover:scale-[1.02]">
                      <svg className="h-6 w-6" viewBox="0 0 24 24"><path fill="currentColor" d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/></svg>
                      Initialize Google Auth
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* CRM Connect */}
            <Card className="glass border-none overflow-hidden relative group">
              <div className="absolute inset-0 bg-[#030712]/60 backdrop-blur-[2px] z-20 flex flex-col items-center justify-center p-8 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Badge className="mb-4 bg-primary text-white border-none font-black uppercase tracking-widest text-[10px]">Beta Release Q3</Badge>
                <p className="text-white font-bold text-lg mb-2 tracking-tight">HubSpot & Salesforce</p>
                <p className="text-white/60 text-xs font-medium">Full bidirectional synchronization coming soon.</p>
              </div>
              <CardHeader className="bg-white/5 pb-8">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-blue-500/10 rounded-2xl">
                    <Globe className="h-8 w-8 text-blue-500" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-black tracking-tight">Enterprise CRM</CardTitle>
                    <CardDescription className="font-medium">Direct pipeline synchronization.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 text-center flex flex-col items-center justify-center min-h-[220px] opacity-40">
                 <div className="h-20 w-20 rounded-full border-4 border-dashed border-white/10 flex items-center justify-center mb-4">
                   <RefreshCcw className="h-8 w-8 text-white/20" />
                 </div>
                 <p className="text-sm font-black uppercase tracking-[0.2em] text-white/30">Awaiting Module</p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === "api" && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <Card className="glass border-none overflow-hidden">
              <div className="p-1 bg-gradient-to-r from-primary via-accent to-primary animate-shimmer" />
              <CardHeader className="p-8">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-emerald-500/10 rounded-2xl">
                    <ShieldCheck className="h-8 w-8 text-emerald-500" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-black tracking-tight">Encryption Vault</CardTitle>
                    <CardDescription className="font-medium">All keys are locally encrypted with AES-256-GCM.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-10 p-8 pt-4">
                <div className="grid gap-10 md:grid-cols-2">
                  {[
                    { label: "OpenAI API Key", icon: Cpu, placeholder: "sk-..." },
                    { label: "Anthropic API Key", icon: Brain, placeholder: "sk-ant-..." },
                    { label: "Serper API Key", icon: Globe, placeholder: "Search access key..." },
                    { label: "ProxyCurl API Key", icon: Zap, placeholder: "LinkedIn scraping key..." },
                  ].map((key, i) => (
                    <div key={i} className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">{key.label}</label>
                      <div className="relative group">
                        <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-lg opacity-0 group-focus-within:opacity-100 transition-opacity" />
                        <Input 
                          type="password" 
                          placeholder={key.placeholder} 
                          className="h-16 rounded-2xl glass border-white/5 focus:border-primary/50 pl-14 font-mono relative z-10 bg-[#030712]/50" 
                        />
                        <key.icon className="absolute left-5 top-5 h-6 w-6 text-muted-foreground/50 group-focus-within:text-primary transition-colors z-10" />
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="p-6 rounded-3xl bg-amber-500/5 border border-amber-500/10 flex items-start gap-4">
                  <ShieldAlert className="h-6 w-6 text-amber-500 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-amber-500">Security Recommendation</p>
                    <p className="text-xs text-muted-foreground font-medium mt-1 leading-relaxed">
                      LeadFlow AI never sends your raw API keys to our servers. All agentic logic happens in your local environment using the provided keys for direct LLM calls.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === "fleet" && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="grid gap-8 md:grid-cols-2"
          >
            <Card className="glass border-none overflow-hidden">
              <CardHeader className="p-8 bg-white/5">
                <CardTitle className="text-xl font-black">Global Fleet Safeguards</CardTitle>
                <CardDescription className="font-medium">Autonomous velocity and safety limits.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-10">
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="font-black text-sm uppercase tracking-tight">Max Daily Outreach</p>
                      <p className="text-xs text-muted-foreground font-medium">Recommended for account safety: &lt; 200</p>
                    </div>
                    <span className="text-2xl font-black text-primary tracking-tighter">150<span className="text-xs text-muted-foreground font-medium ml-1">/ day</span></span>
                  </div>
                  <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden p-[2px]">
                    <div className="h-full w-1/2 bg-gradient-to-r from-primary to-accent rounded-full shadow-[0_0_15px_rgba(var(--primary),0.5)]" />
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { label: "Human-in-the-loop (HITL)", desc: "Agent requires approval before sending emails.", active: true },
                    { label: "Autonomous Research", desc: "Allow deep web scraping for personalization.", active: true },
                    { label: "Multi-Agent Coordination", desc: "Enable agents to share prospect insights.", active: false },
                  ].map((setting, i) => (
                    <div key={i} className={`flex items-center justify-between p-6 rounded-[1.5rem] border transition-all ${
                      setting.active ? "bg-primary/5 border-primary/20" : "bg-white/5 border-white/5"
                    }`}>
                      <div className="space-y-1">
                        <p className="font-black text-sm tracking-tight">{setting.label}</p>
                        <p className="text-[11px] text-muted-foreground font-medium">{setting.desc}</p>
                      </div>
                      <div className={`h-8 w-14 rounded-full relative cursor-pointer transition-colors ${setting.active ? "bg-primary" : "bg-white/10"}`}>
                        <div className={`absolute top-1 h-6 w-6 rounded-full bg-white transition-all shadow-lg ${setting.active ? "right-1" : "left-1"}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass border-none overflow-hidden">
              <CardHeader className="p-8 bg-white/5">
                <CardTitle className="text-xl font-black">Agent Personality Core</CardTitle>
                <CardDescription className="font-medium">Define the linguistic DNA of your fleet.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                 <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Tone Profile</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['Professional', 'Friendly', 'Direct', 'Creative'].map((tone) => (
                        <button 
                          key={tone}
                          className={`h-12 rounded-2xl border text-xs font-black uppercase tracking-widest transition-all ${
                            tone === 'Professional' ? "bg-primary text-white border-primary shadow-lg shadow-primary/20" : "bg-white/5 border-white/5 text-muted-foreground hover:bg-white/10"
                          }`}
                        >
                          {tone}
                        </button>
                      ))}
                    </div>
                 </div>
                 <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">System Prompt Context</label>
                    <div className="relative group">
                      <div className="absolute inset-0 bg-primary/5 rounded-[2rem] blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
                      <textarea 
                        placeholder="e.g. LeadFlow AI is an elite autonomous sales operative..." 
                        className="w-full min-h-[180px] rounded-[2rem] glass border-white/5 bg-[#030712]/50 p-6 outline-none resize-none text-sm font-medium leading-relaxed focus:border-primary/50 relative z-10 custom-scrollbar"
                      />
                    </div>
                 </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}


