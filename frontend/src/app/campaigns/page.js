"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Plus, Play, Pause, Settings2, Loader2, Send, 
  Rocket, BarChart3, MessageSquare, MoreHorizontal,
  Target, Zap, Flame, Globe, Mail, BrainCircuit
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CampaignsPage() {
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeTab, setActiveTab] = useState('active');

  const campaigns = [
    { 
      name: "Q2 Enterprise Outreach", 
      status: "Running", 
      sent: 1240, 
      replies: "12.4%", 
      meetings: 42, 
      progress: 68,
      color: "from-blue-500 to-indigo-600",
      leads: "1.8k leads total"
    },
    { 
      name: "Founder-led Growth", 
      status: "Paused", 
      sent: 450, 
      replies: "8.1%", 
      meetings: 12, 
      progress: 32,
      color: "from-emerald-400 to-teal-500",
      leads: "1.2k leads total"
    },
    { 
      name: "Series A Stealth Search", 
      status: "Running", 
      sent: 890, 
      replies: "15.2%", 
      meetings: 28, 
      progress: 89,
      color: "from-amber-400 to-orange-500",
      leads: "900 leads total"
    }
  ];

  const sequenceSteps = [
    { step: 1, type: "LinkedIn Connection", delay: "Day 1", description: "Soft touch with AI-personalized connection request mentioning recent post." },
    { step: 2, type: "Cold Email #1", delay: "Day 3", description: "Problem-focused email with case study relevant to their industry." },
    { step: 3, type: "LinkedIn Message", delay: "Day 5", description: "Follow-up on LinkedIn referencing the email sent 2 days ago." },
    { step: 4, type: "Cold Email #2", delay: "Day 8", description: "Short, direct nudge with 'Is this a priority?' angle." },
    { step: 5, type: "Neural Call", delay: "Day 12", description: "AI Agent schedules a brief intro call if engagement score > 80." }
  ];

  const startCampaign = async () => {
    if (!confirm("This will actually initiate the autonomous fleet. Proceed?")) return;
    setIsExecuting(true);
    // Simulation
    setTimeout(() => setIsExecuting(false), 2000);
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
            <Rocket className="h-3 w-3" /> Mission Control
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-white">
            Active Campaigns
          </h1>
          <p className="text-muted-foreground text-lg font-medium">
            Deploy autonomous agents to navigate your market.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="glass h-12 px-6 rounded-2xl font-bold">
            <Globe className="mr-2 h-4 w-4" /> Global Safelist
          </Button>
          <Button className="primary-gradient text-white h-12 px-8 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
            <Plus className="mr-2 h-5 w-5" /> New Campaign
          </Button>
        </div>
      </motion.div>

      {/* Stats Quick View */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Active Missions", value: "3", icon: Target, color: "text-blue-500" },
          { label: "Fleet Capacity", value: "84%", icon: Zap, color: "text-amber-500" },
          { label: "Engaged Leads", value: "2,581", icon: Flame, color: "text-orange-500" },
          { label: "Total Bookings", value: "82", icon: Mail, color: "text-emerald-500" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className="glass p-6 rounded-3xl flex items-center justify-between group"
          >
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">{stat.label}</span>
              <div className="text-3xl font-black tracking-tighter">{stat.value}</div>
            </div>
            <div className={`p-3 rounded-2xl bg-white/5 group-hover:scale-110 transition-transform ${stat.color}`}>
              <stat.icon className="h-6 w-6" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Active Campaigns List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Live Deployment
            </h2>
            <div className="flex bg-white/5 p-1 rounded-xl">
              {['active', 'archived'].map((t) => (
                <button 
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${
                    activeTab === t ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:text-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          
          <AnimatePresence>
            {campaigns.map((campaign, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-[2rem] group hover:border-primary/30 transition-all relative overflow-hidden"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
                  <div className="space-y-6 flex-1">
                    <div className="flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${campaign.color} flex items-center justify-center shadow-lg shadow-primary/10`}>
                        <Rocket className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-2xl font-black tracking-tighter">{campaign.name}</h3>
                          <Badge variant="outline" className={
                            campaign.status === 'Running' 
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 px-3 py-1" 
                            : "bg-white/5 text-muted-foreground border-white/10 px-3 py-1"
                          }>
                            {campaign.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground font-medium mt-1">{campaign.leads}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-12 border-y border-white/5 py-6">
                      <div>
                        <div className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-2">Sent</div>
                        <div className="text-2xl font-black tracking-tighter">{campaign.sent}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-2">Reply Rate</div>
                        <div className="text-2xl font-black tracking-tighter text-emerald-500">{campaign.replies}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-2">Meetings</div>
                        <div className="text-2xl font-black tracking-tighter text-primary">{campaign.meetings}</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                        <span className="text-muted-foreground">Autonomous Progress</span>
                        <span className="text-primary">{campaign.progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${campaign.progress}%` }}
                          transition={{ duration: 1.5, ease: "circOut" }}
                          className={`h-full bg-gradient-to-r ${campaign.color}`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col gap-3">
                    <Button size="icon" variant="outline" className="rounded-2xl glass border-none h-14 w-14 hover:scale-110 transition-transform bg-white/5 shadow-xl">
                      {campaign.status === 'Running' ? <Pause className="h-6 w-6 text-white" /> : <Play className="h-6 w-6 text-emerald-500" />}
                    </Button>
                    <Button size="icon" variant="outline" className="rounded-2xl glass border-none h-14 w-14 hover:scale-110 transition-transform bg-white/5 shadow-xl">
                      <Settings2 className="h-6 w-6" />
                    </Button>
                    <Button size="icon" variant="outline" className="rounded-2xl glass border-none h-14 w-14 hover:scale-110 transition-transform bg-white/5 shadow-xl">
                      <MoreHorizontal className="h-6 w-6" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Sequence Preview */}
        <div className="space-y-6">
          <div className="px-2">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              Intelligence Loop
            </h2>
          </div>
          
          <Card className="glass border-none rounded-[2rem] overflow-hidden">
            <CardContent className="p-8">
              <div className="space-y-10 relative">
                {/* Connecting Line */}
                <div className="absolute left-[23px] top-10 bottom-10 w-[2px] bg-gradient-to-b from-primary via-primary/20 to-transparent border-dashed" />
                
                {sequenceSteps.map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + (i * 0.1) }}
                    className="relative pl-16 group"
                  >
                    <div className="absolute left-0 top-0 h-12 w-12 rounded-2xl glass border-primary/20 flex items-center justify-center font-black text-primary group-hover:scale-110 transition-transform z-10 bg-[#030712]/80 backdrop-blur-md">
                      {step.step}
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="font-black text-sm tracking-tight">{step.type}</span>
                        <div className="h-1 w-1 rounded-full bg-white/20" />
                        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{step.delay}</span>
                      </div>
                      <p className="text-xs text-muted-foreground/80 leading-relaxed font-medium">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}

                <div className="pt-6">
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="p-6 rounded-3xl bg-primary/5 border border-primary/20 flex items-start gap-4"
                  >
                    <div className="p-3 bg-primary/10 rounded-2xl">
                      <BrainCircuit className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-black tracking-tight mb-1">Autonomous Fine-Tuning</p>
                      <p className="text-xs text-muted-foreground/70 font-medium leading-relaxed">
                        Fleet AI is currently analyzing sentiment across 1.2k conversations to optimize sequence delays.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

