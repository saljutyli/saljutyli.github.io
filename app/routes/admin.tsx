import { AdminApp } from '../admin/AdminApp'

// Client-only route: the dashboard renders in the browser after the page loads
// (see HydrateFallback in root.tsx). Access is enforced by Supabase Auth and the
// database rules, not by hiding this URL.
export async function clientLoader() {
  return null
}

export function meta() {
  return [{ title: 'لوحة التحكم' }, { name: 'robots', content: 'noindex, nofollow' }]
}

export default function Admin() {
  // The dashboard is always dark.
  return (
    <div className="dark min-h-screen bg-bg text-fg">
      <AdminApp />
    </div>
  )
}
