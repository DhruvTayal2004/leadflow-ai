"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar as CalendarIcon, Clock, Video, 
  ChevronRight, ArrowUpRight, CheckCircle2, 
  Users, DollarSign, Target, CalendarDays,
  ExternalLink, FileText, Bot
} from "lucide-react";
import { motion } from "framer-motion";

const upcomingMeetings = [
  { 
    name: "Sarah Smith", 
    company: "TechFlow", 
    date: "Tomorrow", 
    time: "10:00 AM", 
    type: "Technical Demo", 
    intent: "High",
    avatar: "SS"
  },
  { 
    name: "Emily Chen", 
    company: "Innovate AI", 
    date: "June 15", 
    time: "2:30 PM", 
    type: "Discovery Call", 
    intent: "Medium",
    avatar: "EC"
  },
  { 
    name: "David Kim", 
    company: "GrowthX", 
    date: "June 16", 
    time: "11:00 AM", 
    type: "Closing Call", 
    intent: "High",
    avatar: "DK"
  },
];

const stats = [
  { label: "Meetings Booked", value: "42", icon: CalendarDays, color: "text-blue-500" },
  { label: "Pipeline Value", value: "$124.5k", icon: DollarSign, color: "text-emerald-500" },
  { label: "Conversion Rate", value: "24.2%", icon: Target, color: "text-primary" },
  { label: "Show Rate", value: "92%", icon: CheckCircle2, color: "text-amber-500" },
];

export default function MeetingsPage() {
  return (
    <div className="p-8 space-y-12 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-gradient flex items-center gap-3">
            <CalendarDays className="h-10 w-10 text-primary" />
            Outcome Dashboard
          </h1>
          <p className="text-muted-foreground text-lg">
            Monitor booked meetings and track the revenue impact of your autonomous agents.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="glass border-white/10 h-12 px-6 rounded-full font-bold">
            Sync Calendar
          </Button>
          <Button className="primary-gradient text-white h-12 px-8 rounded-full font-bold shadow-lg shadow-primary/20">
            Open Scheduler
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="glass border-none shadow-xl overflow-hidden group">
              <CardContent className="p-6 relative">
                <div className={`absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity`}>
                  <stat.icon className="h-16 w-16" />
                </div>
                <div className="space-y-2 relative z-10">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                  <div className="flex items-center justify-between">
                    <h3 className="text-3xl font-black">{stat.value}</h3>
                    <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 border-none">
                      <ArrowUpRight className="h-3 w-3 mr-1" /> 12%
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Upcoming Meetings List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Upcoming Missions
            </h2>
          </div>
          
          <div className="space-y-4">
            {upcomingMeetings.map((meeting, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                className="glass p-6 rounded-3xl group hover:border-primary/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-center gap-5">
                  <div className="h-16 w-16 rounded-2xl glass border-white/10 flex items-center justify-center text-xl font-black text-primary group-hover:scale-110 transition-transform">
                    {meeting.avatar}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold">{meeting.name}</h3>
                      <Badge variant="outline" className={`text-[10px] uppercase font-bold border-none ${
                        meeting.intent === 'High' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                      }`}>
                        {meeting.intent} Intent
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{meeting.type} • {meeting.company}</p>
                    <div className="flex items-center gap-4 pt-1">
                      <span className="text-xs font-bold flex items-center gap-1.5 text-primary">
                        <CalendarIcon className="h-3.5 w-3.5" /> {meeting.date}
                      </span>
                      <span className="text-xs font-bold flex items-center gap-1.5 text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" /> {meeting.time}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="glass border-white/10 rounded-xl font-bold h-10 px-4 hover:bg-primary/10 hover:text-primary">
                    <FileText className="h-4 w-4 mr-2" /> Prep
                  </Button>
                  <Button className="primary-gradient text-white rounded-xl font-bold h-10 px-6 shadow-lg shadow-primary/10">
                    <Video className="h-4 w-4 mr-2" /> Join Call
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Briefing */}
        <div className="space-y-6">
          <div className="px-2">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              AI Pre-Call Briefing
            </h2>
          </div>
          
          <Card className="glass border-none h-fit overflow-hidden">
            <div className="p-1 bg-primary/20" />
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold">Next Call: Sarah Smith</h3>
                  <p className="text-xs text-muted-foreground">Starts in 42 minutes</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary">Key Context</p>
                  <p className="text-xs leading-relaxed">
                    TechFlow just launched their 2.0 version. Sarah has been looking for ways to scale their SDR team without hiring more heads.
                  </p>
                </div>
                
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary">Winning Strategy</p>
                  <ul className="text-xs space-y-2 list-disc pl-4">
                    <li>Focus on <strong>autonomous prospecting</strong>.</li>
                    <li>Highlight the <strong>CRM sync</strong> features.</li>
                    <li>Mention success with other <strong>SaaS founders</strong>.</li>
                  </ul>
                </div>
              </div>

              <Button variant="outline" className="w-full h-12 rounded-2xl border-primary/20 text-primary hover:bg-primary/5 font-bold">
                View Full Briefing <ExternalLink className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

