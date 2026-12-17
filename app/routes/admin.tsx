// Client-only route: loads after the fallback page hydrates (see HydrateFallback in root.tsx).
// The Supabase session check will live here.
export async function clientLoader() {
  return null
}

export function meta() {
  return [{ title: 'Admin' }, { name: 'robots', content: 'noindex, nofollow' }]
}

/**
 * Placeholder. The dashboard (login, content editors, preview, publish)
 * is built in a later step. Access will be enforced by Supabase Auth and
 * database row-level security, not by hiding this URL.
 */
export default function Admin() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-3xl font-bold">لوحة التحكم · Dashboard</h1>
      <p className="text-muted">قيد الإنشاء · Under construction</p>
    </main>
  )
}
