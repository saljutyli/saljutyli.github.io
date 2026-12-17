// Supabase Edge Function "publish" (Deno).
//
// Called by the dashboard's Publish button. It:
//   1. checks the caller is the admin (signed in with the two-step code),
//   2. copies the draft into a new published version (public.publish_draft),
//   3. starts the GitHub Actions workflow that rebuilds and deploys the site.
//
// Secrets (Supabase → Edge Functions → Secrets), never in the site code:
//   GITHUB_TOKEN  fine-grained token for this repository only, "Actions: Read and write"
// Optional: GITHUB_REPO (default saljutyli/saljutyli.github.io),
//           GITHUB_WORKFLOW (default ci-cd.yml), GITHUB_REF (default main),
//           ALLOWED_ORIGIN (default https://saljutyli.github.io).
import { createClient } from 'npm:@supabase/supabase-js@2'

const allowedOrigins = (Deno.env.get('ALLOWED_ORIGIN') ?? 'https://saljutyli.github.io')
  .split(',')
  .map((o) => o.trim())

function corsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get('Origin') ?? ''
  const allowLocal = /^http:\/\/localhost:\d+$/.test(origin)
  return {
    'Access-Control-Allow-Origin':
      allowedOrigins.includes(origin) || allowLocal ? origin : allowedOrigins[0]!,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  }
}

Deno.serve(async (req) => {
  const cors = corsHeaders(req)
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return json({ error: 'method not allowed' }, 405)

  const url = Deno.env.get('SUPABASE_URL')
  // The public key the dashboard sent (publishable key), else the project's anon key.
  const key = req.headers.get('apikey') || Deno.env.get('SUPABASE_ANON_KEY')
  if (!url || !key) return json({ error: 'server is not configured' }, 500)

  // Acts as the signed-in user, so database rules (RLS) apply to every query.
  const supabase = createClient(url, key, {
    global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
    auth: { persistSession: false },
  })

  const { data: isAdmin, error: adminError } = await supabase.rpc('is_admin')
  if (adminError || isAdmin !== true) return json({ error: 'not allowed' }, 403)

  const body = await req.json().catch(() => ({}))
  const note = typeof body?.note === 'string' ? body.note.slice(0, 200) : null

  const { data: version, error } = await supabase.rpc('publish_draft', { p_note: note })
  if (error) return json({ error: error.message }, 400)

  // Keep only the characters a GitHub token can contain: a pasted value can carry
  // spaces, line breaks or invisible direction marks, which would break the request.
  const token = (Deno.env.get('GITHUB_TOKEN') ?? '').replace(/[^\x21-\x7E]/g, '')
  const repo = Deno.env.get('GITHUB_REPO') || 'saljutyli/saljutyli.github.io'
  if (!token) return json({ version, deployed: false, error: 'GitHub is not connected yet' }, 200)

  const workflow = Deno.env.get('GITHUB_WORKFLOW') ?? 'ci-cd.yml'
  const ref = Deno.env.get('GITHUB_REF') ?? 'main'
  let res: Response
  try {
    res = await fetch(`https://api.github.com/repos/${repo}/actions/workflows/${workflow}/dispatches`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'portfolio-publish',
      },
      body: JSON.stringify({ ref }),
    })
  } catch (e) {
    const reason = e instanceof Error ? e.message : String(e)
    return json({ version, deployed: false, error: `could not reach GitHub: ${reason}` }, 200)
  }
  if (!res.ok) return json({ version, deployed: false, error: `GitHub answered ${res.status}` }, 200)

  return json({ version, deployed: true })
})
