import { AdminShell } from '@/components/admin/admin-shell'
import { NewClientForm } from '@/components/admin/new-client-form'
import { getEnquiryById } from '@/lib/actions/admin-actions'

export default async function NewClientPage({
  searchParams,
}: {
  searchParams: { enquiry_id?: string }
}) {
  const params = await searchParams
  let enquiry = null
  if (params.enquiry_id) {
    try {
      enquiry = await getEnquiryById(params.enquiry_id)
    } catch {}
  }

  return (
    <AdminShell>
      <div className="max-w-2xl">
        <h1 className="font-serif text-[1.75rem] text-ink">Convert to Client</h1>
        {enquiry && (
          <p className="mt-1 text-sm text-ink-soft">
            Converting enquiry from <strong>{enquiry.full_name}</strong> ({enquiry.email})
          </p>
        )}
        <div className="mt-8">
          <NewClientForm enquiry={enquiry} />
        </div>
      </div>
    </AdminShell>
  )
}
