import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Eye,
  History,
  Info,
  LayoutDashboard,
  Loader2,
  LogOut,
  Rocket,
  Save,
  X,
} from 'lucide-react'
import { seed } from '../content/seed'
import type { SiteContent } from '../content/types'
import { validateContent } from '../content/validate'
import { AdminContext } from './admin-context'
import type { Backend } from './backend'
import { Fields } from './fields'
import { asObj, setKey, type Obj } from './obj'
import { Preview } from './Preview'
import { SECTIONS, sectionLabelOf } from './schema'
import { btnGhost, btnPrimary, btnSecondary, btnSuccess, card, input, label } from './ui'
import { Versions } from './Versions'

type Notice = { tone: 'ok' | 'warn' | 'error' | 'info'; text: string } | null

const TONES = {
  ok: { icon: CheckCircle2, cls: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200' },
  warn: { icon: AlertTriangle, cls: 'border-amber-500/30 bg-amber-500/10 text-amber-200' },
  error: { icon: AlertTriangle, cls: 'border-red-500/30 bg-red-500/10 text-red-200' },
  info: { icon: Info, cls: 'border-sky-500/30 bg-sky-500/10 text-sky-200' },
}

const toContent = (o: Obj) => o as unknown as SiteContent
const message = (e: unknown) => (e instanceof Error ? e.message : '')

export function Dashboard({
  backend,
  onSignOut,
  demo = false,
}: {
  backend: Backend
  onSignOut: () => void
  demo?: boolean
}) {
  const [draft, setDraft] = useState<Obj | null>(null)
  const latest = useRef<Obj | null>(null)
  const [dirty, setDirty] = useState(false)
  const [busy, setBusy] = useState<'save' | 'publish' | null>(null)
  const [notice, setNotice] = useState<Notice>(null)
  const [errors, setErrors] = useState<string[]>([])
  const [view, setView] = useState('profile')
  const [publishOpen, setPublishOpen] = useState(false)
  const [note, setNote] = useState('')

  useEffect(() => {
    latest.current = draft
  }, [draft])

  // Start from the saved draft; otherwise from the published site (or the starting content).
  useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        const saved = await backend.loadDraft()
        if (cancelled) return
        if (saved) return setDraft(saved as unknown as Obj)
        const versions = await backend.listVersions()
        const start = versions[0] ? await backend.loadVersion(versions[0].id) : seed
        if (cancelled) return
        setDraft(structuredClone(start) as unknown as Obj)
        setDirty(true)
        setNotice({ tone: 'info', text: 'هذا محتوى الموقع الحالي. عدّل عليه واضغط «حفظ المسودة».' })
      } catch (e) {
        setNotice({ tone: 'error', text: `تعذر تحميل المحتوى، حدّث الصفحة. ${message(e)}` })
      }
    })()
    return () => {
      cancelled = true
    }
  }, [backend])

  const update = useCallback((fn: (o: Obj) => Obj) => {
    setDraft((d) => (d ? fn(d) : d))
    setDirty(true)
  }, [])

  const save = useCallback(async (): Promise<boolean> => {
    const current = latest.current
    if (!current) return false
    setBusy('save')
    const result = validateContent(current)
    setErrors(result.ok ? [] : result.errors)
    try {
      await backend.saveDraft(toContent(current))
      setDirty(latest.current !== current)
      setNotice(
        result.ok
          ? { tone: 'ok', text: 'انحفظت المسودة. الموقع ما يتغير إلا بعد ما تضغط «نشر».' }
          : { tone: 'warn', text: 'انحفظت المسودة، بس فيها نواقص لازم تكملها قبل النشر (القائمة تحت).' },
      )
      return true
    } catch (e) {
      setNotice({ tone: 'error', text: `تعذر الحفظ: ${message(e)}` })
      return false
    } finally {
      setBusy(null)
    }
  }, [backend])

  const publish = async () => {
    const current = latest.current
    if (!current) return
    const result = validateContent(current)
    if (!result.ok) {
      setErrors(result.errors)
      setPublishOpen(false)
      setNotice({ tone: 'error', text: 'ما يمدي تنشر: فيه نواقص، كمّلها من القائمة تحت.' })
      return
    }
    if (dirty && !(await save())) return
    setBusy('publish')
    try {
      const r = await backend.publish(note.trim())
      setPublishOpen(false)
      setNote('')
      setNotice(
        r.deployed
          ? { tone: 'ok', text: `تم نشر النسخة رقم ${r.version}. الموقع يتحدث خلال دقيقتين إلى ثلاث تقريبًا.` }
          : {
              tone: 'warn',
              text: `انحفظت النسخة رقم ${r.version}، بس تحديث الموقع ما بدأ (${r.error ?? 'سبب غير معروف'}).`,
            },
      )
    } catch (e) {
      setNotice({ tone: 'error', text: `تعذر النشر: ${message(e)}` })
    } finally {
      setBusy(null)
    }
  }

  // Ctrl+S saves; leaving with unsaved changes asks first.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault()
        void save()
      }
    }
    const onLeave = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('beforeunload', onLeave)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('beforeunload', onLeave)
    }
  }, [dirty, save])

  const section = SECTIONS.find((s) => s.id === view)
  const navItem = (active: boolean) =>
    `flex shrink-0 items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm transition ${
      active ? 'bg-accent/15 font-semibold text-accent' : 'text-muted hover:bg-surface hover:text-fg'
    }`
  const tone = notice ? TONES[notice.tone] : null

  return (
    <AdminContext.Provider value={{ backend }}>
      <div className="min-h-screen">
        <header className="sticky top-0 z-30 border-b border-border bg-bg/90 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-sky-500 text-white shadow-lg shadow-primary/30">
                <LayoutDashboard className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-bold">لوحة التحكم</p>
                <p className={`truncate text-xs ${dirty ? 'text-amber-300' : 'text-muted'}`}>
                  {demo ? 'تجربة محلية · ' : ''}
                  {dirty ? 'فيه تعديلات غير محفوظة' : 'كل التعديلات محفوظة'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={import.meta.env.BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnGhost} hidden sm:inline-flex`}
              >
                <ExternalLink className="size-4" aria-hidden="true" /> الموقع
              </a>
              <button
                type="button"
                onClick={() => void save()}
                disabled={!draft || !dirty || busy !== null}
                className={btnSecondary}
              >
                {busy === 'save' ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Save className="size-4" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">حفظ المسودة</span>
              </button>
              <button
                type="button"
                onClick={() => setPublishOpen(true)}
                disabled={!draft || busy !== null}
                className={btnSuccess}
              >
                <Rocket className="size-4" aria-hidden="true" />
                نشر
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className={`${btnGhost} px-2.5`}
                aria-label="تسجيل الخروج"
                title="تسجيل الخروج"
              >
                <LogOut className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-6 px-4 py-6 lg:grid-cols-[220px_minmax(0,1fr)]">
          <nav
            aria-label="أقسام لوحة التحكم"
            className="-mx-4 overflow-x-auto px-4 lg:mx-0 lg:overflow-visible lg:px-0"
          >
            <ul className="flex gap-1 lg:sticky lg:top-24 lg:flex-col">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setView(s.id)}
                    aria-current={view === s.id ? 'page' : undefined}
                    className={navItem(view === s.id)}
                  >
                    <s.icon className="size-4" aria-hidden="true" />
                    {s.label}
                  </button>
                </li>
              ))}
              <li className="my-1 hidden border-t border-border lg:block" aria-hidden="true" />
              <li>
                <button
                  type="button"
                  onClick={() => setView('preview')}
                  aria-current={view === 'preview' ? 'page' : undefined}
                  className={navItem(view === 'preview')}
                >
                  <Eye className="size-4" aria-hidden="true" />
                  معاينة
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setView('versions')}
                  aria-current={view === 'versions' ? 'page' : undefined}
                  className={navItem(view === 'versions')}
                >
                  <History className="size-4" aria-hidden="true" />
                  النسخ المنشورة
                </button>
              </li>
            </ul>
          </nav>

          <main className="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-4">
            {notice && tone ? (
              <div
                role="status"
                className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${tone.cls}`}
              >
                <tone.icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <p className="flex-1 leading-6">{notice.text}</p>
                <button
                  type="button"
                  onClick={() => setNotice(null)}
                  aria-label="إخفاء"
                  className="opacity-70 hover:opacity-100"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}

            {errors.length ? (
              <div className={`${card} border-amber-500/30`}>
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-200">
                  <AlertTriangle className="size-4" aria-hidden="true" /> نواقص لازم تكملها قبل النشر (
                  {errors.length})
                </p>
                <ul className="grid max-h-48 gap-1 overflow-auto text-xs text-muted">
                  {errors.slice(0, 40).map((e) => (
                    <li key={e}>
                      <span className="font-medium text-fg">{sectionLabelOf(e)}</span> —{' '}
                      <span dir="ltr">{e}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {!draft ? (
              <p className="flex items-center gap-2 py-10 text-muted">
                <Loader2 className="size-5 animate-spin" aria-hidden="true" /> جاري تحميل المحتوى…
              </p>
            ) : view === 'preview' ? (
              <Preview content={toContent(draft)} />
            ) : view === 'versions' ? (
              <Versions
                onRestore={(content, id) => {
                  update(() => structuredClone(content) as unknown as Obj)
                  setView('profile')
                  setNotice({
                    tone: 'info',
                    text: `حمّلت النسخة رقم ${id} في المسودة. احفظ وانشر إذا تبي الموقع يرجع لها.`,
                  })
                }}
              />
            ) : section ? (
              <section className={card} aria-label={section.label}>
                {section.field.kind === 'group' ? (
                  <>
                    <h1 className="mb-5 flex items-center gap-2 text-lg font-bold">
                      <section.icon className="size-5 text-accent" aria-hidden="true" /> {section.label}
                    </h1>
                    <Fields
                      fields={section.field.fields}
                      obj={asObj(draft[section.field.key])}
                      update={(fn) =>
                        update((o) => setKey(o, section.field.key, fn(asObj(o[section.field.key]))))
                      }
                    />
                  </>
                ) : (
                  <Fields fields={[section.field]} obj={draft} update={update} />
                )}
              </section>
            ) : null}
          </main>
        </div>

        {publishOpen ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="publish-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          >
            <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl">
              <h2 id="publish-title" className="flex items-center gap-2 text-lg font-bold">
                <Rocket className="size-5 text-emerald-400" aria-hidden="true" /> نشر التعديلات
              </h2>
              <p className="mt-2 text-sm leading-7 text-muted">
                المسودة بتنحفظ كنسخة جديدة، والموقع يتحدث فيها خلال دقيقتين إلى ثلاث. تقدر ترجع لأي نسخة قديمة
                بعدين.
              </p>
              <label htmlFor="publish-note" className={`${label} mt-4`}>
                وش غيّرت؟ (اختياري)
              </label>
              <input
                id="publish-note"
                value={note}
                maxLength={200}
                onChange={(e) => setNote(e.target.value)}
                className={input}
                placeholder="مثل: أضفت شهادة جديدة"
              />
              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPublishOpen(false)}
                  disabled={busy !== null}
                  className={btnSecondary}
                >
                  إلغاء
                </button>
                <button
                  type="button"
                  onClick={() => void publish()}
                  disabled={busy !== null}
                  className={btnPrimary}
                >
                  {busy ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Rocket className="size-4" aria-hidden="true" />
                  )}
                  نشر الحين
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </AdminContext.Provider>
  )
}
