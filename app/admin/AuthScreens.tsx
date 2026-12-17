import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { KeyRound, Loader2, LogIn, LogOut, ShieldAlert, ShieldCheck, Smartphone } from 'lucide-react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { btnPrimary, btnSecondary, input, label } from './ui'

function Shell({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-border bg-surface p-8 shadow-2xl shadow-black/30">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            {icon}
          </span>
          <h1 className="text-xl font-bold">{title}</h1>
        </div>
        {children}
      </div>
    </main>
  )
}

function ErrorText({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">
      {children}
    </p>
  )
}

/** Six-digit code from the authenticator app. */
function CodeInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <input
      inputMode="numeric"
      autoComplete="one-time-code"
      dir="ltr"
      maxLength={6}
      required
      value={value}
      onChange={(e) => onChange(e.target.value.replace(/\D/g, ''))}
      className={`${input} text-center font-mono text-2xl tracking-[0.5em]`}
      placeholder="••••••"
      aria-label="رمز التحقق"
    />
  )
}

export function Loading({ text = 'جاري التحميل…' }: { text?: string }) {
  return (
    <main className="flex min-h-screen items-center justify-center gap-3 text-muted" aria-busy="true">
      <Loader2 className="size-5 animate-spin" aria-hidden="true" />
      {text}
    </main>
  )
}

export function NotConfigured() {
  return (
    <Shell icon={<ShieldAlert className="size-7" />} title="لوحة التحكم غير مربوطة بعد">
      <p className="text-center text-sm leading-7 text-muted">
        لوحة التحكم تحتاج ربط مع Supabase. بعد الإعداد ونشر الموقع من جديد، تقدر تسجل دخولك من هنا.
      </p>
    </Shell>
  )
}

export function LoginScreen({ sb, onDone }: { sb: SupabaseClient; onDone: () => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password })
    setBusy(false)
    if (error)
      setError(
        error.status === 400 ? 'الإيميل أو كلمة السر غير صحيحة.' : 'تعذر تسجيل الدخول، حاول مرة ثانية.',
      )
    else onDone()
  }

  return (
    <Shell icon={<LogIn className="size-7" />} title="تسجيل الدخول للوحة التحكم">
      <form onSubmit={submit} className="grid gap-4">
        <div>
          <label htmlFor="email" className={label}>
            الإيميل
          </label>
          <input
            id="email"
            type="email"
            dir="ltr"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={input}
          />
        </div>
        <div>
          <label htmlFor="password" className={label}>
            كلمة السر
          </label>
          <input
            id="password"
            type="password"
            dir="ltr"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={input}
          />
        </div>
        {error ? <ErrorText>{error}</ErrorText> : null}
        <button type="submit" disabled={busy} className={`${btnPrimary} py-2.5`}>
          {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
          دخول
        </button>
      </form>
    </Shell>
  )
}

/** First sign-in: link an authenticator app (Google Authenticator, Microsoft Authenticator…). */
export function EnrollScreen({ sb, onDone }: { sb: SupabaseClient; onDone: () => void }) {
  const [factor, setFactor] = useState<{ id: string; qr: string; secret: string } | null>(null)
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true
    void (async () => {
      // Remove half-finished setups from earlier attempts, then start a new one.
      const { data: list } = await sb.auth.mfa.listFactors()
      for (const f of list?.all ?? [])
        if (f.status === 'unverified') await sb.auth.mfa.unenroll({ factorId: f.id })
      const { data, error } = await sb.auth.mfa.enroll({
        factorType: 'totp',
        friendlyName: `dashboard-${Date.now()}`,
      })
      if (error || !data) setError('تعذر تجهيز رمز التحقق، حدّث الصفحة وحاول مرة ثانية.')
      else setFactor({ id: data.id, qr: data.totp.qr_code, secret: data.totp.secret })
    })()
  }, [sb])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!factor) return
    setBusy(true)
    setError('')
    const { error } = await sb.auth.mfa.challengeAndVerify({ factorId: factor.id, code })
    setBusy(false)
    if (error) setError('الرمز غير صحيح أو انتهى وقته، جرّب الرمز الجديد.')
    else onDone()
  }

  return (
    <Shell icon={<Smartphone className="size-7" />} title="فعّل التحقق بخطوتين">
      <ol className="mb-5 grid list-decimal gap-1.5 ps-5 text-sm leading-7 text-muted">
        <li>افتح تطبيق المصادقة في جوالك (مثل Google Authenticator).</li>
        <li>امسح الرمز اللي تحت.</li>
        <li>اكتب الرمز المكون من 6 أرقام اللي يطلع في التطبيق.</li>
      </ol>
      {factor ? (
        <form onSubmit={submit} className="grid gap-4">
          <div className="mx-auto rounded-2xl bg-white p-3">
            <img src={factor.qr} alt="رمز QR لتطبيق المصادقة" width={180} height={180} />
          </div>
          <details className="text-center text-xs text-muted">
            <summary className="cursor-pointer">ما تقدر تمسح الرمز؟</summary>
            <p className="mt-2">اكتب هذا المفتاح في التطبيق:</p>
            <code dir="ltr" className="mt-1 block rounded bg-bg px-2 py-1 font-mono break-all select-all">
              {factor.secret}
            </code>
          </details>
          <CodeInput value={code} onChange={setCode} />
          {error ? <ErrorText>{error}</ErrorText> : null}
          <button type="submit" disabled={busy || code.length !== 6} className={`${btnPrimary} py-2.5`}>
            {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
            تفعيل
          </button>
        </form>
      ) : error ? (
        <ErrorText>{error}</ErrorText>
      ) : (
        <p className="flex items-center justify-center gap-2 text-sm text-muted">
          <Loader2 className="size-4 animate-spin" aria-hidden="true" /> جاري التجهيز…
        </p>
      )}
    </Shell>
  )
}

export function VerifyScreen({
  sb,
  onDone,
  onSignOut,
}: {
  sb: SupabaseClient
  onDone: () => void
  onSignOut: () => void
}) {
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { data } = await sb.auth.mfa.listFactors()
    const factor = data?.totp[0]
    if (!factor) {
      setBusy(false)
      return setError('ما فيه تطبيق مصادقة مربوط بالحساب.')
    }
    const { error } = await sb.auth.mfa.challengeAndVerify({ factorId: factor.id, code })
    setBusy(false)
    if (error) setError('الرمز غير صحيح أو انتهى وقته، جرّب الرمز الجديد.')
    else onDone()
  }

  return (
    <Shell icon={<KeyRound className="size-7" />} title="رمز التحقق">
      <form onSubmit={submit} className="grid gap-4">
        <p className="text-center text-sm text-muted">اكتب الرمز المكون من 6 أرقام من تطبيق المصادقة.</p>
        <CodeInput value={code} onChange={setCode} />
        {error ? <ErrorText>{error}</ErrorText> : null}
        <button type="submit" disabled={busy || code.length !== 6} className={`${btnPrimary} py-2.5`}>
          {busy ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <ShieldCheck className="size-4" />
          )}
          تأكيد
        </button>
        <button type="button" onClick={onSignOut} className={btnSecondary}>
          تسجيل الخروج
        </button>
      </form>
    </Shell>
  )
}

export function NotAdminScreen({ onSignOut }: { onSignOut: () => void }) {
  return (
    <Shell icon={<ShieldAlert className="size-7" />} title="ما عندك صلاحية">
      <p className="mb-5 text-center text-sm leading-7 text-muted">
        هذا الحساب مسجل، بس ما هو مضاف كمدير للموقع.
      </p>
      <button type="button" onClick={onSignOut} className={`${btnSecondary} w-full`}>
        <LogOut className="size-4" aria-hidden="true" />
        تسجيل الخروج
      </button>
    </Shell>
  )
}
