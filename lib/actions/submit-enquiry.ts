'use server'

import { createServerSupabaseClient } from '@/lib/supabase/server'
import { EnquirySchema } from '@/lib/schemas/enquiry'

export type EnquiryResult =
  | { success: true; id: string }
  | { success: false; error: string; fieldErrors?: Record<string, string[]> }

export async function submitEnquiry(raw: unknown): Promise<EnquiryResult> {
  // Validate
  const parsed = EnquirySchema.safeParse(raw)
  if (!parsed.success) {
    return {
      success: false,
      error: 'Please check the form for errors.',
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    }
  }

  const data = parsed.data

  try {
    const supabase = await createServerSupabaseClient()

    // Duplicate-submission guard: same email + service within 24 h
    const yesterday = new Date(Date.now() - 86_400_000).toISOString()
    const { data: existing } = await supabase
      .from('outlast_enquiries')
      .select('id, created_at')
      .eq('email', data.email)
      .eq('interested_service', data.interested_service)
      .gte('created_at', yesterday)
      .maybeSingle()

    if (existing) {
      return {
        success: false,
        error:
          'It looks like you already sent an enquiry for this service recently. If you have not heard back within 48 hours, please reach out directly.',
      }
    }

    const { data: row, error } = await supabase
      .from('outlast_enquiries')
      .insert({
        full_name: data.full_name,
        email: data.email,
        country: data.country,
        currency: data.currency,
        interested_service: data.interested_service,
        current_situation: data.current_situation || null,
        main_difficulty: data.main_difficulty || null,
        desired_support: data.desired_support || null,
        referral_source: data.referral_source || null,
        coaching_scope_acknowledged: data.coaching_scope_acknowledged,
        enquiry_status: 'new',
      })
      .select('id')
      .single()

    if (error) {
      console.error('[submitEnquiry] DB error:', error.message)
      return { success: false, error: 'Something went wrong. Please try again shortly.' }
    }

    return { success: true, id: row.id }
  } catch (err) {
    console.error('[submitEnquiry] unexpected:', err)
    return { success: false, error: 'An unexpected error occurred. Please try again.' }
  }
}
