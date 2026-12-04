import { NextResponse } from 'next/server';
import { mockConnectionRequests } from '@/data/mockInnovations';
import { ConnectionRequest } from '@/types/innovategram';

export const dynamic = 'force-static';

const runtimeRequests: ConnectionRequest[] = [];

export async function GET() {
  return NextResponse.json({
    success: true,
    data: [...runtimeRequests, ...mockConnectionRequests]
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newReq: ConnectionRequest = {
      ...body,
      id: body.id || `CR-2026-00${45 + Math.floor(Math.random() * 900)}`,
      status: body.status || 'Pending Innovator Consent',
      createdAt: body.createdAt || new Date().toISOString().split('T')[0]
    };

    if (!runtimeRequests.some(r => r.id === newReq.id)) {
      runtimeRequests.unshift(newReq);
    }

    return NextResponse.json({
      success: true,
      data: newReq
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
