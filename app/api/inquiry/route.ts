import { NextResponse } from 'next/server';
import { inquirySchema } from '@/lib/validators';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'validation_failed', issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  // TODO: send the inquiry to partners@srfabtech.co.
  // Suggested: Resend (https://resend.com) — `await resend.emails.send({...})`.
  // Suggested env var: RESEND_API_KEY, INQUIRY_TO=partners@srfabtech.co.
  // For now we log to the server console so handoff teams can see the payload during dev.
  if (process.env.NODE_ENV !== 'test') {
    console.info('[inquiry]', parsed.data);
  }

  return NextResponse.json({ ok: true });
}
