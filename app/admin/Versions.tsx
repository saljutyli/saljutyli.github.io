import { useEffect, useState } from 'react'
import { History, Loader2, RotateCcw } from 'lucide-react'
import type { SiteContent } from '../content/types'
import { useAdmin } from './admin-context'
import type { VersionInfo } from './backend'
import { btnSecondary, card } from './ui'

const dateFormat = new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

/** Every published version; any of them can be loaded back into the draft. */
export function Versions({ onRestore }: { onRestore: (content: SiteContent, id: number) => void }) {
  const { backend } = useAdmin()
  const [versions, setVersions] = useState<VersionInfo[] | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState<number | null>(null)

  useEffect(() => {
    backend
      .listVersions()
      .then(setVersions)
      .catch(() => setError('تعذر تحميل النسخ المنشورة.'))
  }, [backend])

  const restore = async (id: number) => {
    if (!window.confirm(`تحميل النسخة رقم ${id} في المسودة؟ التعديلات غير المحفوظة بتضيع.`)) return
    setLoading(id)
    try {
      onRestore(await backend.loadVersion(id), id)
    } catch {
      setError('تعذر تحميل هذه النسخة.')
    } finally {
      setLoading(null)
    }
  }

  if (error) return <p className="text-sm text-red-300">{error}</p>
  if (!versions)
    return (
      <p className="flex items-center gap-2 text-sm text-muted">
        <Loader2 className="size-4 animate-spin" aria-hidden="true" /> جاري التحميل…
      </p>
    )
  if (!versions.length)
    return (
      <div className={`${card} text-center text-sm text-muted`}>
        <History className="mx-auto mb-2 size-8" aria-hidden="true" />
        ما نشرت أي نسخة للحين.
      </div>
    )

  return (
    <ol className="grid gap-3">
      {versions.map((v, i) => (
        <li key={v.id} className={`${card} flex flex-wrap items-center justify-between gap-3 py-4`}>
          <div>
            <p className="font-semibold">
              النسخة رقم {v.id}
              {i === 0 ? (
                <span className="ms-2 rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-300">
                  المنشورة الحين
                </span>
              ) : null}
            </p>
            <p className="mt-1 text-xs text-muted">{dateFormat.format(new Date(v.publishedAt))}</p>
            {v.note ? <p className="mt-1 text-sm text-muted">{v.note}</p> : null}
          </div>
          <button
            type="button"
            onClick={() => restore(v.id)}
            disabled={loading !== null}
            className={btnSecondary}
          >
            {loading === v.id ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <RotateCcw className="size-4" aria-hidden="true" />
            )}
            تحميلها في المسودة
          </button>
        </li>
      ))}
    </ol>
  )
}
