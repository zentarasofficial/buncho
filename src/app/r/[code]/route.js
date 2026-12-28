import { NextResponse } from 'next/server';
import { REF_COOKIE } from '@/lib/referrals';

export async function GET(req, { params }) {
  const { code } = await params;
  const res = NextResponse.redirect(new URL('/register', req.url));
  if (/^[a-f0-9]{10}$/.test(code)) {
    res.cookies.set(REF_COOKIE, code, { maxAge: 30 * 86400, httpOnly: true, sameSite: 'lax', path: '/' });
  }
  return res;
}