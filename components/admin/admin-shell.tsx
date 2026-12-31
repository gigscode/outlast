'use client'

import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { LayoutDashboard, Inbox, Users, CreditCard, Settings, LogOut, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Enquiries', href: '/admin/enquiries', icon: Inbox },
  { label: 'Clients', href: '/admin/clients', icon: Users },
  { label: 'Payments', href: '/admin/payments', icon: CreditCard },
  { label: 'Sessions', href: '/admin/sessions', icon: Calendar },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
]

export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()

  async function signOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  return (
    <div className="flex min-h-screen bg-paper">
      {/* Sidebar */}
      <aside className="hidden w-56 shrink-0 flex-col border-r border-line bg-surface lg:flex">
        <div className="border-b border-line px-5 py-5">
          <span className="font-serif text-sm font-medium uppercase tracking-[0.18em] text-ink">
            Outlast
          </span>
          <span className="ml-2 rounded-full bg-moss/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-moss">
            Admin
          </span>
        </div>

        <nav className="flex-1 px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href))
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                  active
                    ? 'bg-ink text-paper'
                    : 'text-ink-soft hover:bg-paper-deep hover:text-ink',
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="border-t border-line px-3 py-4">
          <button
            onClick={signOut}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
          >
            <LogOut className="size-4 shrink-0" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col">
        {/* Mobile header */}
        <div className="flex items-center justify-between border-b border-line bg-surface px-5 py-4 lg:hidden">
          <span className="font-serif text-sm font-medium uppercase tracking-[0.18em] text-ink">
            Outlast Admin
          </span>
          <button onClick={signOut} className="text-sm text-ink-soft hover:text-ink">
            Sign out
          </button>
        </div>

        <main className="flex-1 px-5 py-8 sm:px-8 sm:py-10">
          {children}
        </main>
      </div>
    </div>
  )
}
