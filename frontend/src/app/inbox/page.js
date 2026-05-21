"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Send, Bot, Search, Filter, 
  MessageSquare, Sparkles, User, 
  MoreVertical, Calendar, Zap, 
  ChevronRight, BrainCircuit
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const threads = [
  { id: 1, name: "John Doe", company: "Acme Corp", status: "Needs Review", time: "2m", lastMsg: "What makes this different from other AI?", sentiment: "Curious" },
  { id: 2, name: "Sarah Smith", company: "TechFlow", status: "Auto-Responded", time: "1h", lastMsg: "Sounds good, let's chat tomorrow.", sentiment: "Positive" },
  { id: 3, name: "Mike Johnson", company: "GlobalFit", status: "Objection Handled", time: "2h", lastMsg: "I'm not sure about the pricing yet.", sentiment: "Neutral" },
  { id: 4, name: "Elena Gilbert", company: "Mystic Media", status: "Meeting Booked", time: "5h", lastMsg: "Calendar invite received, thanks!", sentiment: "Positive" },
];

export default function InboxPage() {
  const [selectedThread, setSelectedThread] = useState(threads[0]);

  return (
    <div className="h-[calc(100vh-100px)] p-6 space-y-6 max-w-[1600px] mx-auto overflow-hidden flex flex-col">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-gradient flex items-center gap-3">
            <BrainCircuit className="h-8 w-8 text-primary" />
            Neural Inbox
          </h1>
          <p className="text-muted-foreground text-sm flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            AI Agents are currently handling 12 active conversations
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="glass border-white/10 rounded-full h-10 px-4">
            <Filter className="h-4 w-4 mr-2" /> Filter
          </Button>
          <Button className="primary-gradient text-white rounded-full h-10 px-6 font-bold">
            <Sparkles className="h-4 w-4 mr-2" /> Smart Actions
          </Button>
        </div>
      </motion.div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Sidebar - Thread List */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-[380px] flex flex-col gap-4 overflow-hidden"
        >
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Search conversations..." 
              className="h-12 pl-12 rounded-2xl glass border-white/10 focus:border-primary/50"
            />
          </div>

          <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
            {threads.map((thread) => (
              <motion.div
                key={thread.id}
                onClick={() => setSelectedThread(thread)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`p-4 rounded-3xl cursor-pointer transition-all relative overflow-hidden group ${
                  selectedThread.id === thread.id 
                  ? 'glass border-primary/30 shadow-[0_0_20px_rgba(var(--primary),0.1)]' 
                  : 'bg-white/5 border border-white/5 hover:bg-white/10'
                }`}
              >
                {selectedThread.id === thread.id && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
                )}
                
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-white/10">
                      <AvatarFallback className="bg-primary/20 text-primary font-bold">
                        {thread.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-bold text-sm leading-none mb-1">{thread.name}</h3>
                      <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{thread.company}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-medium">{thread.time}</span>
                </div>

                <p className="text-xs text-muted-foreground line-clamp-1 mb-3">
                  {thread.lastMsg}
                </p>

                <div className="flex items-center justify-between">
                  <Badge variant="outline" className={`text-[9px] px-2 py-0 h-5 border-none font-bold uppercase tracking-tighter ${
                    thread.status === 'Needs Review' ? 'bg-amber-500/10 text-amber-500' :
                    thread.status === 'Meeting Booked' ? 'bg-emerald-500/10 text-emerald-500' :
                    'bg-primary/10 text-primary'
                  }`}>
                    {thread.status}
                  </Badge>
                  <div className={`h-1.5 w-1.5 rounded-full ${
                    thread.sentiment === 'Positive' ? 'bg-emerald-500' :
                    thread.sentiment === 'Curious' ? 'bg-primary' : 'bg-muted-foreground'
                  }`} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Content - Chat Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 glass border-none rounded-[40px] flex flex-col overflow-hidden relative shadow-2xl"
        >
          {/* Chat Header */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12 border-2 border-primary/20">
                <AvatarFallback className="bg-primary/10 text-primary text-lg font-black">
                  {selectedThread.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-lg font-bold">{selectedThread.name}</h2>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="h-4 text-[9px] bg-emerald-500/10 text-emerald-500 border-none">Online</Badge>
                  <span className="text-xs text-muted-foreground">CEO at {selectedThread.company}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button size="icon" variant="ghost" className="rounded-full hover:bg-white/10"><Calendar className="h-5 w-5" /></Button>
              <Button size="icon" variant="ghost" className="rounded-full hover:bg-white/10"><User className="h-5 w-5" /></Button>
              <Button size="icon" variant="ghost" className="rounded-full hover:bg-white/10"><MoreVertical className="h-5 w-5" /></Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar bg-dots-grid">
            <div className="flex justify-end">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="max-w-[70%] group"
              >
                <div className="p-4 rounded-3xl bg-primary text-white shadow-xl shadow-primary/10 relative">
                  <p className="text-sm leading-relaxed">
                    Hey John, noticed Acme's recent Series B funding. Congrats! Are you scaling the sales team currently?
                  </p>
                  <div className="absolute -left-12 bottom-0 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center gap-1">
                    <div className="p-2 bg-white/10 rounded-full"><Bot className="h-4 w-4 text-primary" /></div>
                    <span className="text-[8px] font-bold uppercase">AI</span>
                  </div>
                </div>
                <div className="text-[10px] text-muted-foreground mt-2 px-2 flex items-center gap-2">
                  <Zap className="h-3 w-3 text-primary" /> Sent by Prospecting Agent • 10:42 AM
                </div>
              </motion.div>
            </div>

            <div className="flex justify-start">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="max-w-[70%]"
              >
                <div className="p-4 rounded-3xl glass border-white/10 shadow-lg">
                  <p className="text-sm leading-relaxed">
                    Yes we are. But honestly, we've tried AI tools before and they were too complicated to set up. What makes this different?
                  </p>
                </div>
                <div className="text-[10px] text-muted-foreground mt-2 px-2">
                  Received • 11:15 AM
                </div>
              </motion.div>
            </div>

            <div className="flex justify-end">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="max-w-[70%] group"
              >
                <div className="p-4 rounded-3xl bg-primary/20 border border-primary/30 text-white relative">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1.5 bg-primary/30 rounded-lg"><Sparkles className="h-3 w-3 text-primary" /></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">AI Intervention</span>
                  </div>
                  <p className="text-sm leading-relaxed italic">
                    "Completely understand! Most tools require Zaps and complex workflows. LeadFlow AI is designed so you just connect your accounts, define your ICP, and press start. The system handles the rest autonomously. Would you be open to a 15-minute walkthrough tomorrow?"
                  </p>
                </div>
                <div className="text-[10px] text-muted-foreground mt-2 px-2 flex items-center gap-2">
                  <Badge variant="outline" className="text-[8px] h-4 bg-amber-500/10 text-amber-500 border-none font-bold">AWAITING APPROVAL</Badge>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Footer Input */}
          <div className="p-6 bg-white/5 border-t border-white/5">
            <div className="relative flex items-center gap-4">
              <div className="flex-1 relative">
                <Input 
                  placeholder="Take over or let AI handle it..." 
                  className="h-16 rounded-[24px] glass border-white/10 focus:border-primary/50 pl-6 pr-16 text-sm"
                />
                <Button size="icon" className="absolute right-3 top-3 h-10 w-10 rounded-2xl primary-gradient text-white shadow-lg">
                  <Send className="h-5 w-5" />
                </Button>
              </div>
              <Button size="icon" variant="outline" className="h-16 w-16 rounded-[24px] glass border-white/10 group">
                <Bot className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Right Sidebar - Analytics */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-[320px] hidden xl:flex flex-col gap-6"
        >
          <Card className="glass border-none shadow-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <BrainCircuit className="h-4 w-4 text-primary" />
                Prospect Intelligence
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 pt-2">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-muted-foreground font-medium uppercase tracking-tighter">Buying Intent</span>
                  <span className="text-primary font-black">HIGH (88%)</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-[88%] bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Key Insights</h4>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-[11px] leading-relaxed">
                  "Focused on <strong>implementation speed</strong>. Mentioned bad experience with Zapier-heavy setups."
                </div>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-[11px] leading-relaxed">
                  "Likely decision maker. Connected with CTO on LinkedIn yesterday."
                </div>
              </div>

              <Button variant="outline" className="w-full h-12 rounded-2xl border-white/10 hover:bg-white/5 font-bold gap-2">
                <MessageSquare className="h-4 w-4" /> View Social Profile
              </Button>
            </CardContent>
          </Card>

          <Card className="glass border-none shadow-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold">Suggested Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 flex items-center gap-3 cursor-pointer hover:bg-primary/20 transition-colors">
                <Calendar className="h-4 w-4 text-primary" />
                <span className="text-[11px] font-bold">Book Meeting (Tomorrow 2pm)</span>
                <ChevronRight className="h-3 w-3 ml-auto text-primary" />
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3 cursor-pointer hover:bg-white/10 transition-colors">
                <Zap className="h-4 w-4 text-amber-500" />
                <span className="text-[11px] font-bold">Send Case Study (SaaS)</span>
                <ChevronRight className="h-3 w-3 ml-auto text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

