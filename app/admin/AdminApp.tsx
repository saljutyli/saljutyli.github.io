import { useEffect, useMemo, useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { demoBackend, getSupabase, isConfigured, supabaseBackend } from './backend'
import { Dashboard } from './Dashboard'
import {
  EnrollScreen,
  Loading,
  LoginScreen,
  NotAdminScreen,
  NotConfigured,
  VerifyScreen,
} from './AuthScreens'

type Stage = 'loading' | 'signedOut' | 'enroll' | 'verify' | 'notAdmin' | 'ready' | 'error'

/** Local development only: /admin?demo shows the dashboard with in-memory data. */
function isDemo(): boolean {
  return import.meta.env.DEV && new URLSearchParams(window.location.search).has('demo')
}

/** Where the visitor is in the sign-in steps. */
async function stageOf(sb: SupabaseClient): Promise<Stage> {
  try {
    const { data } = await sb.auth.getSession()
    if (!data.session) return 'signedOut'
    const { data: aal } = await sb.auth.mfa.getAuthenticatorAssuranceLevel()
    if (aal?.currentLevel !== 'aal2') return aal?.nextLevel === 'aal2' ? 'verify' : 'enroll'
    const { data: ok } = await sb.rpc('is_admin')
    return ok === true ? 'ready' : 'notAdmin'
  } catch {
    return 'error'
  }
}

/**
 * Sign-in steps, then the dashboard. The real protection is on the server:
 * every write is checked by database rules (admin + two-step code).
 */
export function AdminApp() {
  const [demo] = useState(() => (isDemo() ? demoBackend() : null))
  if (demo) return <Dashboard backend={demo} onSignOut={() => window.location.assign('/')} demo />
  if (!isConfigured) return <NotConfigured />
  return <SignedInGate />
}

function SignedInGate() {
  const [sb] = useState(getSupabase)
  const backend = useMemo(() => supabaseBackend(sb), [sb])
  const [stage, setStage] = useState<Stage>('loading')
  const resolve = () => void stageOf(sb).then(setStage)

  useEffect(() => {
    let alive = true
    void stageOf(sb).then((s) => alive && setStage(s))
    // Signing out in another tab, or the session ending, brings back the login screen.
    const { data } = sb.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') setTimeout(() => alive && setStage('signedOut'), 0)
    })
    return () => {
      alive = false
      data.subscription.unsubscribe()
    }
  }, [sb])

  const signOut = async () => {
    await sb.auth.signOut()
    setStage('signedOut')
  }

  switch (stage) {
    case 'loading':
      return <Loading />
    case 'signedOut':
      return <LoginScreen sb={sb} onDone={resolve} />
    case 'enroll':
      return <EnrollScreen sb={sb} onDone={resolve} />
    case 'verify':
      return <VerifyScreen sb={sb} onDone={resolve} onSignOut={signOut} />
    case 'notAdmin':
      return <NotAdminScreen onSignOut={signOut} />
    case 'error':
      return <Loading text="تعذر الاتصال. تأكد من الإنترنت وحدّث الصفحة." />
    case 'ready':
      return <Dashboard backend={backend} onSignOut={signOut} />
  }
}
