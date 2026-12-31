import { getEnquiries } from '@/lib/actions/admin-actions'
import { AdminShell } from '@/components/admin/admin-shell'
import { EnquiriesTable } from '@/components/admin/enquiries-table'

export default async function AdminEnquiriesPage() {
  let enquiries = []
  try {
    enquiries = await getEnquiries()
  } catch {}

  return (
    <AdminShell>
      <div className="max-w-5xl">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-[1.75rem] text-ink sm:text-[2rem]">Enquiries</h1>
          <span className="rounded-full bg-moss/10 px-3 py-1 text-xs font-medium text-moss">
            {enquiries.length} total
          </span>
        </div>

        <div className="mt-8">
          <EnquiriesTable enquiries={enquiries} />
        </div>
      </div>
    </AdminShell>
  )
}
