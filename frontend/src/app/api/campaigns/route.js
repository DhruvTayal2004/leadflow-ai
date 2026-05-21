import { NextResponse } from 'next/server';

const mockCampaigns = [
  { id: '1', name: 'Q2 Enterprise Outreach', status: 'Active', leadsCount: 1800, conversionRate: 12.4, autonomousMode: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '2', name: 'Founder-led Growth', status: 'Paused', leadsCount: 1200, conversionRate: 8.1, autonomousMode: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '3', name: 'Series A Stealth Search', status: 'Active', leadsCount: 900, conversionRate: 15.2, autonomousMode: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

export async function GET() {
  try {
    const { default: prisma } = await import('@/lib/prisma');
    const campaigns = await prisma.campaign.findMany({ orderBy: { updatedAt: 'desc' } });
    return NextResponse.json(campaigns);
  } catch {
    return NextResponse.json(mockCampaigns);
  }
}

export async function POST(req) {
  try {
    const { name, autonomous = false } = await req.json();
    if (!name) return NextResponse.json({ error: 'Campaign name is required' }, { status: 400 });

    try {
      const { default: prisma } = await import('@/lib/prisma');
      const campaign = await prisma.campaign.create({
        data: { name, autonomous, status: 'Active' }
      });
      return NextResponse.json(campaign);
    } catch {
      const newCampaign = {
        id: Date.now().toString(), name, status: 'Active',
        leadsCount: 0, conversionRate: 0, autonomousMode: autonomous,
        createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
      };
      mockCampaigns.unshift(newCampaign);
      return NextResponse.json(newCampaign);
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
