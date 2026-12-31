import { z } from 'zod'

export const EnquirySchema = z.object({
  full_name: z
    .string()
    .min(2, 'Please enter your full name.')
    .max(100, 'Name is too long.')
    .trim(),
  email: z
    .string()
    .email('Please enter a valid email address.')
    .max(254, 'Email is too long.')
    .transform((v) => v.toLowerCase().trim()),
  country: z
    .string()
    .min(2, 'Please select your country.')
    .max(100),
  currency: z.enum(['NGN', 'USD'], {
    errorMap: () => ({ message: 'Please select NGN or USD.' }),
  }),
  interested_service: z.enum(['checkup_call', 'six_week_sprint'], {
    errorMap: () => ({ message: 'Please select a service.' }),
  }),
  current_situation: z
    .string()
    .max(2000, 'Please keep this under 2,000 characters.')
    .optional()
    .or(z.literal('')),
  main_difficulty: z
    .string()
    .max(2000, 'Please keep this under 2,000 characters.')
    .optional()
    .or(z.literal('')),
  desired_support: z
    .string()
    .max(2000, 'Please keep this under 2,000 characters.')
    .optional()
    .or(z.literal('')),
  referral_source: z
    .string()
    .max(200)
    .optional()
    .or(z.literal('')),
  coaching_scope_acknowledged: z
    .boolean()
    .refine((v) => v === true, {
      message: 'Please confirm you understand Outlast provides coaching, not medical or psychiatric treatment.',
    }),
})

export type EnquiryInput = z.infer<typeof EnquirySchema>
