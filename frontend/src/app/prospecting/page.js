"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Compass, Search, Sparkles, Loader2, 
  CheckCircle2, Globe, Mail,
  Target, Zap, Brain
} from "lucide-react";

const Linkedin = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
import { motion, AnimatePresence } from "framer-motion";

export default function ProspectingPage() {
  const [isSearching, setIsSearching] = useState(false);
  const [foundLeads, setFoundLeads] = useState([]);
  const [icp, setIcp] = useState("SaaS Founders in North America, Series A+, 10-50 employees");

  const startSearch = () => {
    setIsSearching(true);
    setFoundLeads([]);
    
    // Simulate multi-stage agentic search
    setTimeout(() => {
      const mockLeads = [
        { name: "Marc Benioff", company: "Salesforce", role: "CEO", match: "98%", status: "Verifying Email..." },
        { name: "Stewart Butterfield", company: "Slack", role: "Co-founder", match: "95%", status: "Searching LinkedIn..." },
        { name: "Brian Chesky", company: "Airbnb", role: "CEO", match: "92%", status: "Matching ICP..." },
      ];
      
      let currentIdx = 0;
      const interval = setInterval(() => {
        if (currentIdx < mockLeads.length) {
          setFoundLeads(prev => [...prev, mockLeads[currentIdx]]);
          currentIdx++;
        } else {
          clearInterval(interval);
          setIsSearching(false);
        }
      }, 1500);
    }, 1000);
  };

  return (
    <div className="p-8 space-y-12 max-w-7xl mx-auto">
      {/* Page Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-gradient flex items-center gap-3">
            <Compass className="h-10 w-10 text-primary" />
            Autonomous Prospecting
          </h1>
          <p className="text-muted-foreground text-lg">
            Our agents scan 50+ data sources to find your ideal customers.
          </p>
        </div>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* ICP Config */}
        <Card className="lg:col-span-1 glass border-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Target ICP
            </CardTitle>
            <CardDescription>Define who your agent should find.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Natural Language ICP</label>
              <textarea 
                value={icp}
                onChange={(e) => setIcp(e.target.value)}
                className="w-full h-32 p-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm leading-relaxed"
                placeholder="Describe your ideal customer..."
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-blue-400" />
                  <span className="text-xs font-medium">Search Global</span>
                </div>
                <div className="w-8 h-4 bg-primary/20 rounded-full relative">
                  <div className="absolute right-1 top-1 w-2 h-2 bg-primary rounded-full" />
                </div>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 opacity-50">
                <div className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4 text-sky-400" />
                  <span className="text-xs font-medium">LinkedIn Sales Nav</span>
                </div>
                <div className="w-8 h-4 bg-white/10 rounded-full relative" />
              </div>
            </div>

            <Button 
              onClick={startSearch}
              disabled={isSearching}
              className="w-full primary-gradient text-white h-12 rounded-full font-bold shadow-lg shadow-primary/20"
            >
              {isSearching ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Agent Working...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-4 w-4" />
                  Start Prospecting
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Live Search Stream */}
        <Card className="lg:col-span-2 glass border-none overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 bg-white/5">
            <div>
              <CardTitle>Agent Live Stream</CardTitle>
              <CardDescription>Real-time lead discovery & verification.</CardDescription>
            </div>
            {isSearching && (
              <Badge variant="outline" className="animate-pulse bg-primary/10 border-primary/30 text-primary">
                Neural Scan Active
              </Badge>
            )}
          </CardHeader>
          <CardContent className="p-0">
            <div className="min-h-[400px] flex flex-col">
              <AnimatePresence mode="popLayout">
                {foundLeads.length === 0 && !isSearching ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-4"
                  >
                    <div className="p-6 bg-white/5 rounded-full animate-float">
                      <Brain className="h-12 w-12 text-primary opacity-50" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold">Awaiting Instructions</h3>
                      <p className="text-muted-foreground max-w-xs mx-auto">
                        Your agents are ready to deploy. Configure your ICP and click "Start Prospecting".
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <div className="p-6 space-y-4">
                    {foundLeads.map((lead, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        className="flex items-center justify-between p-4 glass rounded-2xl border border-white/5 hover:border-white/10 transition-all group"
                      >
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center border border-white/10 text-xl font-bold group-hover:scale-110 transition-transform">
                            {lead.name[0]}
                          </div>
                          <div>
                            <div className="font-bold flex items-center gap-2">
                              {lead.name}
                              <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                            </div>
                            <div className="text-xs text-muted-foreground">{lead.role} @ {lead.company}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Match Score</div>
                            <div className="text-primary font-black">{lead.match}</div>
                          </div>
                          <div className="flex gap-2">
                            <div className="p-2 bg-white/5 rounded-lg border border-white/5 hover:text-primary transition-colors cursor-pointer">
                              <Linkedin className="h-4 w-4" />
                            </div>
                            <div className="p-2 bg-white/5 rounded-lg border border-white/5 hover:text-primary transition-colors cursor-pointer">
                              <Mail className="h-4 w-4" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                    {isSearching && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-3 p-4 bg-primary/5 rounded-2xl border border-dashed border-primary/30"
                      >
                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                        <span className="text-xs font-medium text-primary uppercase tracking-widest animate-pulse">
                          Scanning Database Cluster 7...
                        </span>
                      </motion.div>
                    )}
                  </div>
                )}
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats Section */}
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { label: "Data Points Scanned", value: "1.2M", icon: Target },
          { label: "Verification Accuracy", value: "99.2%", icon: Sparkles },
          { label: "Daily Lead Capacity", value: "5,000", icon: Zap },
        ].map((stat, i) => (
          <div key={i} className="glass p-6 rounded-3xl flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-2xl text-primary">
              <stat.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
