import { getSettings } from '@/lib/actions/admin-actions'
import { AdminShell } from '@/components/admin/admin-shell'
import { SettingsForm } from '@/components/admin/settings-form'

export default async function AdminSettingsPage() {
  let settings: Record<string, unknown> = {}
  let loadError: string | null = null

  try {
    settings = await getSettings()
  } catch (err: any) {
    loadError = err.message ?? 'Could not load settings.'
  }

  return (
    <AdminShell>
      <div className="max-w-3xl">
        <h1 className="font-serif text-[1.75rem] text-ink sm:text-[2rem]">Settings</h1>
        <p className="mt-1 text-sm text-ink-soft">
          Business configuration. Changes take effect immediately.
        </p>
        {loadError && (
          <div className="mt-6 rounded-xl border border-destructive/30 bg-destructive/5 px-5 py-4 text-sm text-destructive">
            <strong className="font-medium">Could not load settings:</strong> {loadError}
            <p className="mt-1 text-xs opacity-80">
              Make sure you have run the database migration in your Supabase project.
            </p>
          </div>
        )}
        <div className="mt-8">
          <SettingsForm settings={settings} />
        </div>
      </div>
    </AdminShell>
  )
}
