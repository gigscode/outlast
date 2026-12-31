import { getSettings } from '@/lib/actions/admin-actions'
import { AdminShell } from '@/components/admin/admin-shell'
import { SettingsForm } from '@/components/admin/settings-form'

export default async function AdminSettingsPage() {
  let settings: Record<string, unknown> = {}
  try {
    settings = await getSettings()
  } catch {}

  return (
    <AdminShell>
      <div className="max-w-3xl">
        <h1 className="font-serif text-[1.75rem] text-ink sm:text-[2rem]">Settings</h1>
        <p className="mt-1 text-sm text-ink-soft">
          Business configuration. Changes take effect immediately.
        </p>
        <div className="mt-8">
          <SettingsForm settings={settings} />
        </div>
      </div>
    </AdminShell>
  )
}
