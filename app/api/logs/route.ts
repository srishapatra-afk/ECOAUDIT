import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import WasteLog from '@/lib/models/WasteLog';

// GET /api/logs — fetch all waste logs, newest first
export async function GET() {
  try {
    await connectDB();
    const logs = await WasteLog.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json(logs, { status: 200 });
  } catch (error) {
    console.error('[GET /api/logs]', error);
    return NextResponse.json({ error: 'Failed to fetch logs' }, { status: 500 });
  }
}

// POST /api/logs — create a new waste log entry
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { category, weight, lat, lng } = body;

    // --- Anti-fraud: lat/lng must be present and numeric ---
    if (
      typeof lat !== 'number' ||
      typeof lng !== 'number' ||
      isNaN(lat) ||
      isNaN(lng)
    ) {
      return NextResponse.json(
        { error: 'Valid geolocation (lat/lng) is required. Manual location entry is not permitted.' },
        { status: 400 }
      );
    }

    if (!category || typeof weight !== 'number' || weight <= 0) {
      return NextResponse.json(
        { error: 'category and a positive weight are required.' },
        { status: 400 }
      );
    }

    await connectDB();
    const log = await WasteLog.create({ category, weight, lat, lng });

    return NextResponse.json(log, { status: 201 });
  } catch (error: unknown) {
    console.error('[POST /api/logs]', error);
    if (
      error instanceof Error &&
      (error as NodeJS.ErrnoException).name === 'ValidationError'
    ) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to create log' }, { status: 500 });
  }
}
