import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const MC_PASSWORD = process.env.MC_PASSWORD || 'vizbiz2026';

export async function POST(request: Request) {
  try {
    const { password } = await request.json();
    
    if (password === MC_PASSWORD) {
      const response = NextResponse.json({ success: true });
      response.cookies.set('mc_auth', 'authenticated', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 1 week
      });
      return response;
    }
    
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}