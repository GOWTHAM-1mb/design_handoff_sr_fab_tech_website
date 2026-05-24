'use client';

import { useState } from 'react';

export function NewsletterForm() {
  const [status, setStatus] = useState<'idle' | 'pending' | 'done' | 'error'>('idle');
  const [email, setEmail] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setStatus('pending');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('done');
      setEmail('');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="footer__news-form" onSubmit={onSubmit} noValidate>
      <label className="sr-only" htmlFor="newsletter-email">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        placeholder="name@company.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        aria-invalid={status === 'error'}
      />
      <button type="submit" disabled={status === 'pending' || status === 'done'}>
        {status === 'done' ? '✓ Subscribed' : status === 'pending' ? '…' : status === 'error' ? 'Try again' : 'Subscribe'}
      </button>
    </form>
  );
}
