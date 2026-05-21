"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, Mail, MousePointerClick, Calendar, 
  ArrowUpRight, Activity, Brain, Rocket, 
  Target, Sparkles, ShieldCheck, Zap
} from "lucide-react";
import { motion } from "framer-motion";

const metrics = [
  { title: "Total Leads Found", value: "12,450", change: "+15.2%", icon: Users, color: "text-blue-500" },
  { title: "Emails Sent", value: "8,231", change: "+8.1%", icon: Mail, color: "text-purple-500" },
  { title: "Avg. Reply Rate", value: "18.4%", change: "+2.3%", icon: MousePointerClick, color: "text-emerald-500" },
  { title: "Meetings Booked", value: "42", change: "+12", icon: Calendar, color: "text-primary" },
];

const agents = [
  { name: "Prospector", status: "Active", task: "Scraping LinkedIn Founders", efficiency: "98%", icon: Target },
  { name: "Copywriter", status: "Idle", task: "Awaiting Campaign Input", efficiency: "94%", icon: Sparkles },
  { name: "Outreach", status: "Active", task: "Sending personalized emails", efficiency: "99%", icon: Rocket },
  { name: "Closer", status: "Active", task: "Handling objections", efficiency: "87%", icon: ShieldCheck },
];

export default function Dashboard() {
  return (
    <div className="p-8 space-y-12 max-w-7xl mx-auto overflow-hidden">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-gradient">
            LeadFlow <span className="text-primary">OS</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Your autonomous sales engine is operating at <span className="text-primary font-semibold">96% efficiency</span> today.
          </p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-2.5 rounded-full primary-gradient text-white font-medium shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
            New Campaign
          </button>
          <div className="flex items-center gap-2 px-4 py-2 glass rounded-full">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-medium">System Online</span>
          </div>
        </div>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="glass glass-hover border-none group">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  {metric.title}
                </CardTitle>
                <metric.icon className={`h-4 w-4 ${metric.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{metric.value}</div>
                <p className="text-xs text-muted-foreground flex items-center mt-2">
                  <span className="text-emerald-500 font-medium flex items-center mr-1">
                    <ArrowUpRight className="h-3 w-3 mr-0.5"/> {metric.change}
                  </span> 
                  vs last month
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Agents Status */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold">Autonomous Agent Fleet</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              className="glass p-5 rounded-2xl space-y-4 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <agent.icon className="h-12 w-12" />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <agent.icon className="h-5 w-5" />
                  </div>
                  <span className="font-semibold">{agent.name}</span>
                </div>
                <Badge variant="outline" className={
                  agent.status === 'Active' 
                  ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" 
                  : "bg-orange-500/10 text-orange-500 border-orange-500/20"
                }>
                  {agent.status}
                </Badge>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Current Task</p>
                <p className="text-sm font-medium line-clamp-1">{agent.task}</p>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Efficiency</span>
                <span className="text-primary font-bold">{agent.efficiency}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-8 lg:grid-cols-7">
        <Card className="lg:col-span-4 glass border-none">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Autonomous Activity Stream</CardTitle>
              <CardDescription>Live neural feedback from your agents.</CardDescription>
            </div>
            <Activity className="h-5 w-5 text-primary animate-pulse" />
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { time: "2m ago", agent: "Closer", action: "Responded to objection 'Too expensive' from John Doe.", status: "positive", detail: "Sentiment analysis: High Intent" },
                { time: "15m ago", agent: "Scheduling Agent", action: "Booked a 30m demo with Sarah Smith for tomorrow.", status: "success", detail: "Calendar sync: Confirmed" },
                { time: "1h ago", agent: "Prospector", action: "Added 145 new leads from LinkedIn matching ICP.", status: "info", detail: "Average match score: 8.9/10" },
                { time: "2h ago", agent: "Outreach", action: "Sent 50 highly personalized cold emails.", status: "info", detail: "AI Personality: Professional & Direct" },
              ].map((log, i) => (
                <div key={i} className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors">
                  <div className={`mt-1 rounded-full p-2 ${
                    log.status === 'success' ? 'bg-emerald-500/20 text-emerald-500' :
                    log.status === 'positive' ? 'bg-blue-500/20 text-blue-500' :
                    'bg-primary/20 text-primary'
                  }`}>
                    <Zap className="h-4 w-4" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">
                        <span className="text-muted-foreground font-normal mr-2">{log.time}</span>
                        {log.agent}
                      </p>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{log.detail}</span>
                    </div>
                    <p className="text-sm text-muted-foreground/80">{log.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 glass border-none flex flex-col">
          <CardHeader>
            <CardTitle>Active Campaigns</CardTitle>
            <CardDescription>Performance tracking for live outreach.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-6">
            {[
              { name: "Q3 Agency Founders", progress: 85, leads: 1200, color: "from-blue-500 to-cyan-500" },
              { name: "Local Gyms Dubai", progress: 45, leads: 450, color: "from-emerald-500 to-teal-500" },
              { name: "SaaS Series A", progress: 12, leads: 2100, color: "from-primary to-accent" },
            ].map((campaign, i) => (
              <div key={i} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="font-medium text-sm flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${campaign.color}`} />
                    {campaign.name}
                  </div>
                  <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-tighter">Running</Badge>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${campaign.progress}%` }}
                    transition={{ duration: 1, delay: i * 0.2 }}
                    className={`h-full bg-gradient-to-r ${campaign.color}`} 
                  />
                </div>
                <div className="flex justify-between text-[11px] text-muted-foreground font-medium">
                  <span>{campaign.leads} LEADS TARGETED</span>
                  <span>{campaign.progress}% COMPLETE</span>
                </div>
              </div>
            ))}
            
            <div className="mt-auto pt-6 border-t border-white/5">
              <div className="bg-primary/10 rounded-2xl p-4 flex items-center gap-4">
                <div className="p-3 bg-primary/20 rounded-xl">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold">Optimization Available</p>
                  <p className="text-xs text-muted-foreground">AI recommends adjusting wait times for Dubai campaign.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

