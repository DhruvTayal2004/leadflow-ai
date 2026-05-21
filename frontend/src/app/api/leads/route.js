import { NextResponse } from 'next/server';

// In-memory store for demo (Netlify serverless doesn't support SQLite)
let mockLeads = [
  { id: '1', name: 'Marc Benioff', email: 'marc@salesforce.com', company: 'Salesforce', title: 'CEO', status: 'Hot', score: 98, createdAt: new Date().toISOString() },
  { id: '2', name: 'Sarah Chen', email: 'sarah@techflow.io', company: 'TechFlow', title: 'Founder', status: 'Warm', score: 87, createdAt: new Date().toISOString() },
  { id: '3', name: 'James Rivera', email: 'james@growthx.co', company: 'GrowthX', title: 'CTO', status: 'Cold', score: 72, createdAt: new Date().toISOString() },
  { id: '4', name: 'Emily Watson', email: 'emily@innovateai.com', company: 'Innovate AI', title: 'VP Sales', status: 'Hot', score: 95, createdAt: new Date().toISOString() },
  { id: '5', name: 'David Kim', email: 'david@seriesa.vc', company: 'Series A VC', title: 'Partner', status: 'Warm', score: 81, createdAt: new Date().toISOString() },
];

export async function GET() {
  try {
    // Try Prisma first (works locally)
    const { default: prisma } = await import('@/lib/prisma');
    const leads = await prisma.lead.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json(leads);
  } catch {
    // Fallback to mock data (Netlify serverless)
    return NextResponse.json(mockLeads);
  }
}

export async function POST(req) {
  try {
    const data = await req.json();
    const leads = Array.isArray(data) ? data : [data];

    try {
      const { default: prisma } = await import('@/lib/prisma');
      let createdCount = 0;
      for (const lead of leads) {
        if (!lead.email || !lead.name) continue;
        await prisma.lead.upsert({
          where: { email: lead.email },
          update: { name: lead.name, company: lead.company || 'Unknown', title: lead.title || '' },
          create: {
            name: lead.name, email: lead.email,
            company: lead.company || 'Unknown', title: lead.title || '',
            score: Math.floor(Math.random() * 40) + 50,
          }
        });
        createdCount++;
      }
      return NextResponse.json({ success: true, count: createdCount });
    } catch {
      // Fallback: add to mock store
      let count = 0;
      for (const lead of leads) {
        if (!lead.email || !lead.name) continue;
        mockLeads.unshift({
          id: Date.now().toString() + count,
          name: lead.name, email: lead.email,
          company: lead.company || 'Unknown', title: lead.title || '',
          status: 'Cold', score: Math.floor(Math.random() * 40) + 50,
          createdAt: new Date().toISOString()
        });
        count++;
      }
      return NextResponse.json({ success: true, count });
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
