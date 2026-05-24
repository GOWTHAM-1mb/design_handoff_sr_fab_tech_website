'use client';

import { Fragment, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { inquirySchema, type InquiryInput } from '@/lib/validators';
import { Field, Input, Select, Textarea } from './Input';

type Props = {
  /** Used as the "No." identifier on the form-card header */
  formNumber: string;
};

const INDUSTRIES = [
  'Corporate gifting',
  'Meal prep brand',
  'Restaurant chain',
  'Lifestyle & wellness',
  'Hospitality group',
  'Airline / carrier',
  'Other',
];

const VOLUME_OPTIONS: { value: NonNullable<InquiryInput['volume']>; label: string }[] = [
  { value: '120-480', label: '120 – 480' },
  { value: '480-1200', label: '480 – 1,200' },
  { value: '1200-4000', label: '1,200 – 4,000' },
  { value: '4000+', label: '4,000 +' },
];

export function InquiryForm({ formNumber }: Props) {
  const [status, setStatus] = useState<'idle' | 'pending' | 'done' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      volume: '480-1200',
      sampleKit: true,
      source: 'for-brands',
      message: '',
    },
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
        <div className="label">— Partnership inquiry</div>
        <div className="num">{formNumber}</div>
      </div>

      <input type="hidden" {...register('source')} value="for-brands" />

      <div className="form-grid">
        <Field label="Company name" required htmlFor="company" error={errors.company?.message}>
          <Input
            id="company"
            type="text"
            placeholder="e.g. Marina Hospitality Group"
            aria-invalid={!!errors.company || undefined}
            {...register('company')}
          />
        </Field>

        <Field label="Your name" required htmlFor="name" error={errors.name?.message}>
          <Input
            id="name"
            type="text"
            placeholder="First & last"
            aria-invalid={!!errors.name || undefined}
            {...register('name')}
          />
        </Field>

        <Field label="Industry" required htmlFor="industry" error={errors.industry?.message}>
          <Select id="industry" aria-invalid={!!errors.industry || undefined} {...register('industry')}>
            <option value="">Select an industry</option>
            {INDUSTRIES.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </Select>
        </Field>

        <Field label="Work email" required htmlFor="email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            placeholder="name@company.com"
            aria-invalid={!!errors.email || undefined}
            {...register('email')}
          />
        </Field>

        <Field
          label="Expected monthly volume"
          required
          full
          help="Approximate is fine — we'll refine the number on the discovery call."
          error={errors.volume?.message}
        >
          <div className="seg" role="radiogroup" aria-label="Expected monthly volume">
            {VOLUME_OPTIONS.map((opt, idx) => {
              const id = `v-${idx}`;
              return (
                <Fragment key={id}>
                  <input type="radio" id={id} value={opt.value} {...register('volume')} />
                  <label htmlFor={id}>{opt.label}</label>
                </Fragment>
              );
            })}
          </div>
        </Field>

        <Field label="Tell us about your brand" optional full htmlFor="message" error={errors.message?.message}>
          <Textarea
            id="message"
            placeholder="Audience, distribution, what brought you here. Anything we should know before our first call."
            {...register('message')}
          />
        </Field>
      </div>

      <div className="form-card__foot">
        <label className="check">
          <input type="checkbox" {...register('sampleKit')} />
          <span>Send me a sample kit with my reply — five business days, no commitment.</span>
        </label>
        <button
          type="submit"
          className={`btn--gold-submit${status === 'done' ? ' is-sent' : ''}`}
          disabled={status === 'pending' || status === 'done'}
        >
          {status === 'done' ? 'Submitted ✓' : status === 'pending' ? 'Sending…' : status === 'error' ? 'Try again' : 'Submit Inquiry'}
          <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M2 7h10M8 3l4 4-4 4" />
          </svg>
        </button>
      </div>
    </form>
  );
}
