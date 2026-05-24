'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { inquirySchema, type InquiryInput } from '@/lib/validators';
import { Field, Input, Select, Textarea } from './Input';

type Props = { formNumber: string };

const TYPES: NonNullable<InquiryInput['type']>[] = [
  'New Partnership',
  'Sample Request',
  'Marketing Collab',
  'Other',
];

export function ContactForm({ formNumber }: Props) {
  const [status, setStatus] = useState<'idle' | 'pending' | 'done' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { source: 'contact', sampleKit: true, message: '' },
  });

  async function onSubmit(values: InquiryInput) {
    setStatus('pending');
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-card__head">
        <div className="label">— Inquiry form</div>
        <div className="num">{formNumber}</div>
      </div>

      <input type="hidden" {...register('source')} value="contact" />

      <div className="form-grid">
        <Field label="Your name" required htmlFor="c-name" error={errors.name?.message}>
          <Input
            id="c-name"
            type="text"
            placeholder="First & last"
            aria-invalid={!!errors.name || undefined}
            {...register('name')}
          />
        </Field>

        <Field label="Company" required htmlFor="c-company" error={errors.company?.message}>
          <Input
            id="c-company"
            type="text"
            placeholder="Marina Hospitality Group"
            aria-invalid={!!errors.company || undefined}
            {...register('company')}
          />
        </Field>

        <Field label="Email" required htmlFor="c-email" error={errors.email?.message}>
          <Input
            id="c-email"
            type="email"
            placeholder="name@company.com"
            aria-invalid={!!errors.email || undefined}
            {...register('email')}
          />
        </Field>

        <Field label="Type of inquiry" required htmlFor="c-type" error={errors.type?.message}>
          <Select id="c-type" aria-invalid={!!errors.type || undefined} {...register('type')}>
            <option value="">Select an inquiry type</option>
            {TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        </Field>

        <Field
          label="Message"
          optional
          full
          htmlFor="c-message"
          help="Approximate volume, timing, and audience are useful — we'll refine on the call."
          error={errors.message?.message}
        >
          <Textarea
            id="c-message"
            placeholder="Tell us about your brand, your timeline, and what brought you here. We read every word."
            {...register('message')}
          />
        </Field>
      </div>

      <div className="form-card__foot">
        <label className="check">
          <input type="checkbox" {...register('sampleKit')} />
          <span>Send me the sample kit with my reply — five business days, no commitment.</span>
        </label>
        <button
          type="submit"
          className={`btn--gold-submit${status === 'done' ? ' is-sent' : ''}`}
          disabled={status === 'pending' || status === 'done'}
        >
          {status === 'done'
            ? 'Sent · We will reply within 2 days ✓'
            : status === 'pending'
              ? 'Sending…'
              : status === 'error'
                ? 'Try again'
                : 'Send Inquiry'}
          <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M2 7h10M8 3l4 4-4 4" />
          </svg>
        </button>
      </div>
    </form>
  );
}
