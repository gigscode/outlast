/**
 * Central pricing configuration.
 * All amounts in smallest whole currency unit (₦ or $).
 * Live founding-client availability is managed in outlast_settings.
 * Never hardcode availability — always check the database.
 */

export const PRICING = {
  checkup_call: {
    NGN: {
      full: 50_000,
      label: '₦50,000',
    },
    USD: {
      full: 150,
      label: '$150',
    },
  },
  six_week_sprint: {
    NGN: {
      founding: 300_000,
      standard: 400_000,
      founding_label: '₦300,000',
      standard_label: '₦400,000',
      deposit_60: 180_000,
      balance_40: 120_000,
      deposit_60_label: '₦180,000',
      balance_40_label: '₦120,000',
      founding_deposit_60: 180_000,
      founding_balance_40: 120_000,
    },
    USD: {
      founding: 1_200,
      standard: 1_500,
      founding_label: '$1,200',
      standard_label: '$1,500',
      deposit_60: 720,
      balance_40: 480,
      deposit_60_label: '$720',
      balance_40_label: '$480',
      founding_deposit_60: 720,
      founding_balance_40: 480,
    },
  },
} as const

export type ServiceType = 'checkup_call' | 'six_week_sprint'
export type Currency = 'NGN' | 'USD'

/** How many founding-client slots exist per currency. Defaults if DB not available. */
export const FOUNDING_CLIENT_DEFAULTS = {
  NGN: 3,
  USD: 3,
} as const

/**
 * Calculate Sprint pricing after applying a Checkup Call credit.
 * Returns NaN-safe corrected values.
 */
export function calculateSprintWithCredit({
  currency,
  isFounding,
  checkupCredit,
}: {
  currency: Currency
  isFounding: boolean
  checkupCredit: number
}) {
  const sprint = PRICING.six_week_sprint[currency]
  const basePrice = isFounding ? sprint.founding : sprint.standard
  const creditedPrice = Math.max(0, basePrice - checkupCredit)

  // Maintain 60/40 split on the credited total
  const deposit = Math.round(creditedPrice * 0.6)
  const balance = creditedPrice - deposit

  return {
    basePrice,
    checkupCredit,
    creditedPrice,
    deposit,
    balance,
  }
}

/** Format a currency amount for display */
export function formatPrice(amount: number, currency: Currency): string {
  if (currency === 'NGN') {
    return `₦${amount.toLocaleString('en-NG')}`
  }
  return `$${amount.toLocaleString('en-US')}`
}
