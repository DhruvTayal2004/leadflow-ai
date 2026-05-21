"use client";

import { useState, useEffect, useRef } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Download, Filter, Upload, Search, 
  MoreHorizontal, Mail, Building2, User 
} from "lucide-react";
import Papa from "papaparse";
import { motion, AnimatePresence } from "framer-motion";

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const res = await fetch('/api/leads');
      if (!res.ok) throw new Error('API returned ' + res.status);
      const data = await res.json();
      setLeads(data || []);
    } catch (err) {
      console.error('Fetch leads error:', err);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        const formattedLeads = results.data.map(row => {
          const keys = Object.keys(row);
          const emailKey = keys.find(k => k.toLowerCase().includes('email'));
          const nameKey = keys.find(k => k.toLowerCase() === 'name' || k.toLowerCase().includes('first'));
          const companyKey = keys.find(k => k.toLowerCase().includes('company') || k.toLowerCase().includes('account'));
          const titleKey = keys.find(k => k.toLowerCase().includes('title') || k.toLowerCase().includes('role'));

          return {
            name: nameKey ? row[nameKey] : "Unknown",
            email: emailKey ? row[emailKey] : "",
            company: companyKey ? row[companyKey] : "Unknown",
            title: titleKey ? row[titleKey] : "",
          };
        }).filter(lead => lead.email);

        if (formattedLeads.length === 0) {
          alert("No valid leads found in CSV. Make sure it has an 'Email' column.");
          setIsUploading(false);
          return;
        }

        try {
          const res = await fetch('/api/leads', {
            method: 'POST',
            body: JSON.stringify(formattedLeads),
            headers: { 'Content-Type': 'application/json' }
          });
          if (res.ok) {
            await fetchLeads();
          }
        } catch (error) {
          console.error("Error saving leads:", error);
        } finally {
          setIsUploading(false);
          if (fileInputRef.current) fileInputRef.current.value = '';
        }
      }
    });
  };

  const filteredLeads = leads.filter(lead => 
    lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lead.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div className="space-y-1">
          <h1 className="text-4xl font-bold tracking-tight text-gradient">Leads CRM</h1>
          <p className="text-muted-foreground text-lg">Manage and qualify your generated prospects.</p>
        </div>
        <div className="flex gap-3">
          <input type="file" accept=".csv" className="hidden" ref={fileInputRef} onChange={handleFileUpload} />
          <Button 
            variant="outline" 
            className="glass glass-hover border-none h-11 px-6 rounded-full"
            onClick={() => fileInputRef.current?.click()} 
            disabled={isUploading}
          >
            <Upload className="mr-2 h-4 w-4" /> {isUploading ? "Uploading..." : "Import CSV"}
          </Button>
          <Button className="primary-gradient text-white border-none h-11 px-8 rounded-full shadow-lg shadow-primary/20">
            Export Results
          </Button>
        </div>
      </motion.div>

      <div className="glass rounded-3xl p-6 space-y-6">
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search prospects..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="glass glass-hover border-none rounded-xl"><Filter className="mr-2 h-4 w-4" /> Filter</Button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/5 bg-white/5">
          <Table>
            <TableHeader className="bg-white/5">
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableHead className="w-[300px]">Lead</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>AI Score</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence>
                {filteredLeads.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center h-48 text-muted-foreground">
                      <div className="flex flex-col items-center gap-2">
                        <User className="h-8 w-8 opacity-20" />
                        <p>No prospects found matching your criteria.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredLeads.map((lead, i) => (
                    <motion.tr 
                      key={lead.id || i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-white/10 hover:bg-white/5 transition-colors group"
                    >
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full primary-gradient flex items-center justify-center text-white font-bold">
                            {lead.name[0]}
                          </div>
                          <div>
                            <div className="font-semibold">{lead.name}</div>
                            <div className="text-xs text-muted-foreground flex items-center gap-1">
                              <Mail className="h-3 w-3" /> {lead.email}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <div className="text-sm font-medium">{lead.company}</div>
                            <div className="text-[10px] text-muted-foreground uppercase">{lead.title}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          lead.status === 'Hot' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' : 
                          lead.status === 'Warm' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' : 
                          'bg-blue-500/10 text-blue-500 border-blue-500/20'
                        }>
                          {lead.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary" 
                              style={{ width: `${lead.score}%` }} 
                            />
                          </div>
                          <span className="text-sm font-bold text-primary">{lead.score}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/10">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

