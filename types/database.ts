export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type EnquiryStatus =
  | 'new'
  | 'reviewing'
  | 'suitable'
  | 'unsuitable'
  | 'invited'
  | 'converted'
  | 'closed'

export type ServiceType = 'checkup_call' | 'six_week_sprint'

export type Currency = 'NGN' | 'USD'

export type EngagementStatus =
  | 'awaiting_payment'
  | 'onboarding'
  | 'in_progress'
  | 'awaiting_revision'
  | 'completed'
  | 'cancelled'

export type PaymentStatus = 'pending' | 'pending_verification' | 'verified' | 'failed' | 'refunded'

export type SessionStatus =
  | 'pending'
  | 'scheduled'
  | 'completed'
  | 'rescheduled'
  | 'cancelled'

export type PaymentStage = 'full' | 'deposit_60' | 'balance_40'

export interface OutlastEnquiry {
  id: string
  full_name: string
  email: string
  country: string
  currency: Currency
  interested_service: ServiceType
  current_situation: string | null
  main_difficulty: string | null
  desired_support: string | null
  referral_source: string | null
  coaching_scope_acknowledged: boolean
  enquiry_status: EnquiryStatus
  admin_notes: string | null
  created_at: string
  updated_at: string
}

export interface OutlastClient {
  id: string
  enquiry_id: string | null
  full_name: string
  email: string
  country: string
  currency: Currency
  service_type: ServiceType
  agreed_price: number
  checkup_credit: number
  amount_paid: number
  outstanding_balance: number
  payment_status: PaymentStatus
  engagement_status: EngagementStatus
  start_date: string | null
  expected_end_date: string | null
  created_at: string
  updated_at: string
}

export interface OutlastSession {
  id: string
  client_id: string
  week_number: number | null
  session_title: string
  scheduled_at: string | null
  session_status: SessionStatus
  private_admin_notes: string | null
  client_action: string | null
  completed_at: string | null
  created_at: string
}

export interface OutlastPayment {
  id: string
  client_id: string
  amount: number
  currency: Currency
  payment_stage: PaymentStage
  payment_reference: string | null
  payment_method: string | null
  payment_status: PaymentStatus
  verified_by: string | null
  paid_at: string | null
  created_at: string
}

export interface OutlastSetting {
  id: string
  key: string
  value: Json
  updated_at: string
  updated_by: string | null
}

export interface Database {
  public: {
    Tables: {
      outlast_enquiries: {
        Row: OutlastEnquiry
        Insert: Omit<OutlastEnquiry, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<OutlastEnquiry, 'id' | 'created_at'>>
      }
      outlast_clients: {
        Row: OutlastClient
        Insert: Omit<OutlastClient, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<OutlastClient, 'id' | 'created_at'>>
      }
      outlast_sessions: {
        Row: OutlastSession
        Insert: Omit<OutlastSession, 'id' | 'created_at'>
        Update: Partial<Omit<OutlastSession, 'id' | 'created_at'>>
      }
      outlast_payments: {
        Row: OutlastPayment
        Insert: Omit<OutlastPayment, 'id' | 'created_at'>
        Update: Partial<Omit<OutlastPayment, 'id' | 'created_at'>>
      }
      outlast_settings: {
        Row: OutlastSetting
        Insert: Omit<OutlastSetting, 'id' | 'updated_at'>
        Update: Partial<Omit<OutlastSetting, 'id'>>
      }
    }
  }
}
