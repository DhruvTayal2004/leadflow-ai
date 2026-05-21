import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const account = await prisma.account.findFirst();
    return NextResponse.json(account || {});
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) throw new Error("Email and App Password required.");

    const existing = await prisma.account.findFirst();
    let account;
    if (existing) {
      account = await prisma.account.update({
        where: { id: existing.id },
        data: { email, password }
      });
    } else {
      account = await prisma.account.create({
        data: { email, password }
      });
    }

    return NextResponse.json({ success: true, email: account.email });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
