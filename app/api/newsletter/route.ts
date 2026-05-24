import { NextResponse } from 'next/server';
import { newsletterSchema } from '@/lib/validators';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'validation_failed', issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  // TODO: subscribe `parsed.data.email` to "The Quarterly" mailing list.
  // Suggested: Mailchimp / Buttondown / Resend Audiences.
  // Suggested env var: NEWSLETTER_LIST_ID, NEWSLETTER_API_KEY.
  if (process.env.NODE_ENV !== 'test') {
    console.info('[newsletter]', parsed.data.email);
  }

  return NextResponse.json({ ok: true });
}
