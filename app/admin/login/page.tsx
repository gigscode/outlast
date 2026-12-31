import type { Metadata } from 'next'
import { AdminLoginForm } from '@/components/admin/login-form'

export const metadata: Metadata = {
  title: 'Admin · Outlast',
  robots: { index: false, follow: false },
}

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-5">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="font-serif text-[1.3rem] font-medium uppercase tracking-[0.2em] text-ink">
            Outlast
          </span>
          <p className="mt-1 text-sm text-ink-soft">Admin access</p>
        </div>
        <AdminLoginForm />
        <p className="mt-6 text-center text-xs text-ink-soft">
          This area is restricted to authorised administrators.
        </p>
      </div>
    </div>
  )
}
