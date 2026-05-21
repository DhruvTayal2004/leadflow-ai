import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import nodemailer from 'nodemailer';
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized. Please connect Google Auth in Settings." }, { status: 401 });
    }

    // 1. Get Google OAuth Account for this user
    const account = await prisma.account.findFirst({
      where: { userId: session.user.id, provider: "google" }
    });

    if (!account || !account.access_token) {
      return NextResponse.json({ error: "No Google OAuth account found. Please reconnect in Settings." }, { status: 400 });
    }

    // 2. Setup Nodemailer with XOAuth2
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        type: 'OAuth2',
        user: session.user.email,
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        refreshToken: account.refresh_token,
        accessToken: account.access_token
      }
    });

    // 3. Get active Leads
    const leads = await prisma.lead.findMany({
      where: { status: "Cold" },
      take: 10
    });

    if (leads.length === 0) {
      return NextResponse.json({ error: "No 'Cold' leads found. Please import more leads in the CRM." }, { status: 400 });
    }

    let sentCount = 0;

    // 4. Send Personalized Outreach
    for (const lead of leads) {
      const companyRef = lead.company && lead.company !== "Unknown" ? `at ${lead.company}` : "recently";
      
      const emailBody = `Hi ${lead.name},\n\nI noticed you're doing great things ${companyRef}. I'd love to show you how our AI system can help scale your outbound sales entirely on autopilot.\n\nAre you open to a quick 10-minute chat next week?\n\nBest,\nLeadFlow AI Agent\n\n(Sent via LeadFlow Autonomous Execution Engine)`;

      await transporter.sendMail({
        from: session.user.email,
        to: lead.email,
        subject: `Quick question for ${lead.company !== "Unknown" ? lead.company : lead.name}`,
        text: emailBody
      });

      // Update lead status in DB
      await prisma.lead.update({
        where: { id: lead.id },
        data: { status: "Contacted" }
      });
      
      sentCount++;
    }

    return NextResponse.json({ success: true, sent: sentCount });

  } catch (error) {
    console.error("Campaign execution error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
