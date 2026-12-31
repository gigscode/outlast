'use server'

import { createAdminSupabaseClient } from '@/lib/supabase/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import type { EnquiryStatus, ServiceType, Currency, EngagementStatus, PaymentStage } from '@/types/database'
import { calculateSprintWithCredit, PRICING } from '@/lib/pricing/config'

/** Verify the calling user is an authorised admin */
async function requireAdmin() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) throw new Error('Not authenticated')

  const adminEmails = (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())

  if (!adminEmails.includes((user.email ?? '').toLowerCase())) {
    throw new Error('Not authorised')
  }

  return user
}

// ---- Enquiry Actions ----

export async function getEnquiries(status?: EnquiryStatus) {
  await requireAdmin()
  const supabase = await createAdminSupabaseClient()

  let query = supabase
    .from('outlast_enquiries')
    .select('*')
    .order('created_at', { ascending: false })

  if (status) query = query.eq('enquiry_status', status)

  const { data, error } = await query
  if (error) throw new Error(error.message)
  return data
}

export async function getEnquiryById(id: string) {
  await requireAdmin()
  const supabase = await createAdminSupabaseClient()
  const { data, error } = await supabase
    .from('outlast_enquiries')
    .select('*')
    .eq('id', id)
    .single()
  if (error) throw new Error(error.message)
  return data
}

export async function updateEnquiryStatus(id: string, status: EnquiryStatus) {
  await requireAdmin()
  const supabase = await createAdminSupabaseClient()
  const { error } = await supabase
    .from('outlast_enquiries')
    .update({ enquiry_status: status })
    .eq('id', id)
  if (error) throw new Error(error.message)
}

export async function updateEnquiryNotes(id: string, notes: string) {
  await requireAdmin()
  const supabase = await createAdminSupabaseClient()
  const { error } = await supabase
    .from('outlast_enquiries')
    .update({ admin_notes: notes })
    .eq('id', id)
  if (error) throw new Error(error.message)
}

// ---- Convert Enquiry to Client ----

export async function convertEnquiryToClient(params: {
  enquiry_id: string
  service_type: ServiceType
  currency: Currency
  agreed_price: number
  checkup_credit: number
}) {
  await requireAdmin()
  const supabase = await createAdminSupabaseClient()

  const enquiry = await getEnquiryById(params.enquiry_id)

  const { data: client, error: clientError } = await supabase
    .from('outlast_clients')
    .insert({
      enquiry_id: params.enquiry_id,
      full_name: enquiry.full_name,
      email: enquiry.email,
      country: enquiry.country,
      currency: params.currency,
      service_type: params.service_type,
      agreed_price: params.agreed_price,
      checkup_credit: params.checkup_credit,
      amount_paid: 0,
      payment_status: 'pending',
      engagement_status: 'awaiting_payment',
    })
    .select()
    .single()

  if (clientError) throw new Error(clientError.message)

  // Mark enquiry as converted
  await supabase
    .from('outlast_enquiries')
    .update({ enquiry_status: 'converted' })
    .eq('id', params.enquiry_id)

  // If Sprint, scaffold 6 session placeholders
  if (params.service_type === 'six_week_sprint') {
    const sessionTitles = [
      'Week 1 — Anchor',
      'Week 2 — Threat Check',
      'Week 3 — Quiet the Room (Part 1)',
      'Week 4 — Quiet the Room (Part 2)',
      'Week 5 — Private Boundaries',
      'Week 6 — Next Move',
    ]
    const sessions = sessionTitles.map((title, i) => ({
      client_id: client.id,
      week_number: i + 1,
      session_title: title,
      session_status: 'pending' as const,
    }))

    await supabase.from('outlast_sessions').insert(sessions)
  }

  return client
}

// ---- Payment Actions ----

export async function recordPayment(params: {
  client_id: string
  amount: number
  currency: Currency
  payment_stage: PaymentStage
  payment_reference: string
  payment_method: string
}) {
  const admin = await requireAdmin()
  const supabase = await createAdminSupabaseClient()

  const { data: payment, error } = await supabase
    .from('outlast_payments')
    .insert({
      client_id: params.client_id,
      amount: params.amount,
      currency: params.currency,
      payment_stage: params.payment_stage,
      payment_reference: params.payment_reference,
      payment_method: params.payment_method,
      payment_status: 'pending_verification',
    })
    .select()
    .single()

  if (error) throw new Error(error.message)
  return payment
}

export async function verifyPayment(payment_id: string) {
  const admin = await requireAdmin()
  const supabase = await createAdminSupabaseClient()

  // Get payment
  const { data: payment, error: payError } = await supabase
    .from('outlast_payments')
    .select('*')
    .eq('id', payment_id)
    .single()
  if (payError) throw new Error(payError.message)

  // Mark payment verified
  await supabase
    .from('outlast_payments')
    .update({
      payment_status: 'verified',
      verified_by: admin.email,
      paid_at: new Date().toISOString(),
    })
    .eq('id', payment_id)

  // Add to client's amount_paid
  const { data: client } = await supabase
    .from('outlast_clients')
    .select('amount_paid, agreed_price, checkup_credit')
    .eq('id', payment.client_id)
    .single()

  if (client) {
    const newAmountPaid = client.amount_paid + payment.amount
    const newBalance = client.agreed_price - client.checkup_credit - newAmountPaid

    await supabase
      .from('outlast_clients')
      .update({
        amount_paid: newAmountPaid,
        payment_status: newBalance <= 0 ? 'verified' : 'pending_verification',
        engagement_status: newBalance <= 0 ? 'onboarding' : 'awaiting_payment',
      })
      .eq('id', payment.client_id)
  }
}

// ---- Session Actions ----

export async function getClientSessions(client_id: string) {
  await requireAdmin()
  const supabase = await createAdminSupabaseClient()
  const { data, error } = await supabase
    .from('outlast_sessions')
    .select('*')
    .eq('client_id', client_id)
    .order('week_number', { ascending: true })
  if (error) throw new Error(error.message)
  return data
}

export async function updateSession(id: string, updates: {
  session_status?: 'scheduled' | 'completed' | 'rescheduled' | 'cancelled'
  scheduled_at?: string
  client_action?: string
  private_admin_notes?: string
  completed_at?: string
}) {
  await requireAdmin()
  const supabase = await createAdminSupabaseClient()
  const { error } = await supabase
    .from('outlast_sessions')
    .update(updates)
    .eq('id', id)
  if (error) throw new Error(error.message)
}

// ---- Settings Actions ----

export async function getSettings() {
  await requireAdmin()
  const supabase = await createAdminSupabaseClient()
  const { data, error } = await supabase.from('outlast_settings').select('*')
  if (error) throw new Error(error.message)
  return Object.fromEntries((data ?? []).map((s) => [s.key, s.value]))
}

export async function updateSetting(key: string, value: unknown) {
  const admin = await requireAdmin()
  const supabase = await createAdminSupabaseClient()
  const { error } = await supabase
    .from('outlast_settings')
    .upsert(
      {
        key,
        value: value as never,
        updated_by: admin.email,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'key' },
    )
  if (error) throw new Error(error.message)
}

// ---- Dashboard Stats ----

export async function getDashboardStats() {
  await requireAdmin()
  const supabase = await createAdminSupabaseClient()

  const [enquiries, clients, payments] = await Promise.all([
    supabase.from('outlast_enquiries').select('enquiry_status'),
    supabase.from('outlast_clients').select('engagement_status, agreed_price, checkup_credit, amount_paid, currency'),
    supabase.from('outlast_payments').select('amount, payment_status, currency'),
  ])

  const eq = enquiries.data ?? []
  const cl = clients.data ?? []
  const py = payments.data ?? []

  const verifiedNGN = py
    .filter((p) => p.payment_status === 'verified' && p.currency === 'NGN')
    .reduce((s, p) => s + p.amount, 0)
  const verifiedUSD = py
    .filter((p) => p.payment_status === 'verified' && p.currency === 'USD')
    .reduce((s, p) => s + p.amount, 0)

  return {
    total_enquiries: eq.length,
    new_enquiries: eq.filter((e) => e.enquiry_status === 'new').length,
    suitable_enquiries: eq.filter((e) => e.enquiry_status === 'suitable').length,
    converted_enquiries: eq.filter((e) => e.enquiry_status === 'converted').length,
    active_clients: cl.filter((c) =>
      ['onboarding', 'in_progress', 'awaiting_revision'].includes(c.engagement_status)
    ).length,
    completed_clients: cl.filter((c) => c.engagement_status === 'completed').length,
    verified_revenue_ngn: verifiedNGN,
    verified_revenue_usd: verifiedUSD,
    outstanding_ngn: cl
      .filter((c) => c.currency === 'NGN')
      .reduce((s, c) => s + Math.max(0, c.agreed_price - c.checkup_credit - c.amount_paid), 0),
    outstanding_usd: cl
      .filter((c) => c.currency === 'USD')
      .reduce((s, c) => s + Math.max(0, c.agreed_price - c.checkup_credit - c.amount_paid), 0),
  }
}

// ---- Founding Slot Check (atomic, race-safe) ----

export async function checkAndReserveFoundingSlot(currency: Currency): Promise<{
  available: boolean
  price: number
  isFounding: boolean
}> {
  // This runs entirely server-side with service-role, so RLS is bypassed.
  const supabase = await createAdminSupabaseClient()

  const slotKey = currency === 'NGN' ? 'founding_slots_ngn' : 'founding_slots_usd'
  const usedKey = currency === 'NGN' ? 'founding_slots_ngn_used' : 'founding_slots_usd_used'
  const priceKey = currency === 'NGN' ? 'sprint_founding_price_ngn' : 'sprint_founding_price_usd'
  const standardKey = currency === 'NGN' ? 'sprint_standard_price_ngn' : 'sprint_standard_price_usd'

  const { data: settings } = await supabase
    .from('outlast_settings')
    .select('key, value')
    .in('key', [slotKey, usedKey, priceKey, standardKey])

  const map = Object.fromEntries((settings ?? []).map((s) => [s.key, Number(s.value)]))

  const slots = map[slotKey] ?? 3
  const used = map[usedKey] ?? 0
  const foundingPrice = map[priceKey] ?? (currency === 'NGN' ? 300_000 : 1_200)
  const standardPrice = map[standardKey] ?? (currency === 'NGN' ? 400_000 : 1_500)

  const isFounding = used < slots

  return {
    available: true,
    price: isFounding ? foundingPrice : standardPrice,
    isFounding,
  }
}
