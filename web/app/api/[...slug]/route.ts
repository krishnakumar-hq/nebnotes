import { NextResponse } from 'next/server';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

function notFoundJson() {
  return NextResponse.json(
    { error: 'API endpoint not found.', code: 'NOT_FOUND' },
    { status: 404, headers: NO_STORE_HEADERS }
  );
}

export async function GET() {
  return notFoundJson();
}

export async function POST() {
  return notFoundJson();
}

export async function PUT() {
  return notFoundJson();
}

export async function PATCH() {
  return notFoundJson();
}

export async function DELETE() {
  return notFoundJson();
}
