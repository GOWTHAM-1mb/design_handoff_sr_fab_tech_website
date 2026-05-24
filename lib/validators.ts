import { z } from 'zod';

export const inquirySchema = z.object({
  name: z.string().min(1, 'Required').max(120),
  company: z.string().min(1, 'Required').max(200),
  email: z.string().email('Enter a valid email'),
  // Industry is required on the For Brands form, optional on the Contact form.
  industry: z.string().max(100).optional(),
  // Contact form uses an inquiry "type" select.
  type: z
    .enum(['New Partnership', 'Sample Request', 'Marketing Collab', 'Other'])
    .optional(),
  volume: z.enum(['120-480', '480-1200', '1200-4000', '4000+']).optional(),
  message: z.string().max(4000).optional().default(''),
  sampleKit: z.boolean().optional().default(true),
  source: z.enum(['for-brands', 'contact']),
});
export type InquiryInput = z.infer<typeof inquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().email('Enter a valid email'),
});
export type NewsletterInput = z.infer<typeof newsletterSchema>;
