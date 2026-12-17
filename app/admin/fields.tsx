import { useId, useRef, useState, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  FileText,
  ImagePlus,
  Loader2,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react'
import { assetUrl, techIconUrl } from '../lib/site'
import { useAdmin } from './admin-context'
import { MaskEditor } from './MaskEditor'
import { extensionOf, MAX_UPLOAD_BYTES, prepareImage, type Box } from './media'
import { asList, asObj, move, setKey, type Obj } from './obj'
import { BUNDLED_ICONS, type Field } from './schema'
import { btnDanger, btnGhost, btnSecondary, input, label } from './ui'

/** Changes the object that holds the fields. Takes a function so async uploads never overwrite newer edits. */
export type Update = (fn: (o: Obj) => Obj) => void

type Props<K extends Field['kind']> = { field: Extract<Field, { kind: K }>; obj: Obj; update: Update }

const LANGS = [
  { id: 'ar', name: 'عربي', dir: 'rtl' },
  { id: 'en', name: 'English', dir: 'ltr' },
] as const

export function Fields({ fields, obj, update }: { fields: Field[]; obj: Obj; update: Update }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      {fields
        .filter((f) => !f.when || f.when(obj))
        .map((f) => (
          <FieldBlock key={`${f.kind}:${f.key}`} field={f} obj={obj} update={update} />
        ))}
    </div>
  )
}

function FieldBlock({ field, obj, update }: { field: Field; obj: Obj; update: Update }) {
  switch (field.kind) {
    case 'text':
      return <TextField field={field} obj={obj} update={update} />
    case 'localized':
      return <LocalizedField field={field} obj={obj} update={update} />
    case 'number':
      return <NumberField field={field} obj={obj} update={update} />
    case 'select':
      return <SelectField field={field} obj={obj} update={update} />
    case 'checkbox':
      return <CheckboxField field={field} obj={obj} update={update} />
    case 'tags':
      return <TagsField key={JSON.stringify(obj[field.key] ?? [])} field={field} obj={obj} update={update} />
    case 'localizedList':
      return <LocalizedListField field={field} obj={obj} update={update} />
    case 'image':
      return <ImageField field={field} obj={obj} update={update} />
    case 'icon':
      return <IconField field={field} obj={obj} update={update} />
    case 'file':
      return <FileField field={field} obj={obj} update={update} />
    case 'group':
      return <GroupField field={field} obj={obj} update={update} />
    case 'list':
      return <ListField field={field} obj={obj} update={update} />
  }
}

function Hint({ children }: { children?: ReactNode }) {
  return children ? <p className="mt-1.5 text-xs text-muted">{children}</p> : null
}

function Message({ children }: { children?: ReactNode }) {
  return children ? (
    <p role="alert" className="mt-2 text-xs text-red-300">
      {children}
    </p>
  ) : null
}

function str(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function TextField({ field, obj, update }: Props<'text'>) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className={label}>
        {field.label}
        {field.optional ? <span className="text-muted/70"> (اختياري)</span> : null}
      </label>
      <input
        id={id}
        type={field.type ?? 'text'}
        dir={field.ltr ? 'ltr' : undefined}
        value={str(obj[field.key])}
        placeholder={field.placeholder}
        onChange={(e) => {
          const v = e.target.value
          update((o) => setKey(o, field.key, field.optional && v.trim() === '' ? undefined : v))
        }}
        className={input}
      />
      <Hint>{field.hint}</Hint>
    </div>
  )
}

function LocalizedInputs({
  value,
  onChange,
  multiline,
  labelledBy,
}: {
  value: Obj
  onChange: (lang: 'ar' | 'en', v: string) => void
  multiline?: boolean
  labelledBy?: string
}) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {LANGS.map((l) => (
        <label key={l.id} dir={l.dir} className="relative block">
          <span className="pointer-events-none absolute end-2 top-2 rounded bg-surface-2 px-1.5 py-0.5 text-[10px] font-semibold text-muted">
            {l.name}
          </span>
          {multiline ? (
            <textarea
              dir={l.dir}
              lang={l.id}
              rows={4}
              aria-labelledby={labelledBy}
              value={str(value[l.id])}
              onChange={(e) => onChange(l.id, e.target.value)}
              className={`${input} pe-16 leading-7`}
            />
          ) : (
            <input
              dir={l.dir}
              lang={l.id}
              aria-labelledby={labelledBy}
              value={str(value[l.id])}
              onChange={(e) => onChange(l.id, e.target.value)}
              className={`${input} pe-16`}
            />
          )}
        </label>
      ))}
    </div>
  )
}

function LocalizedField({ field, obj, update }: Props<'localized'>) {
  const id = useId()
  return (
    <div>
      <p id={id} className={label}>
        {field.label}
        {field.optional ? <span className="text-muted/70"> (اختياري)</span> : null}
      </p>
      <LocalizedInputs
        labelledBy={id}
        multiline={field.multiline}
        value={asObj(obj[field.key])}
        onChange={(lang, v) =>
          update((o) => {
            const next = { ar: '', en: '', ...asObj(o[field.key]), [lang]: v }
            const empty = !next.ar.trim() && !next.en.trim()
            return setKey(o, field.key, field.optional && empty ? undefined : next)
          })
        }
      />
      <Hint>{field.hint}</Hint>
    </div>
  )
}

function NumberField({ field, obj, update }: Props<'number'>) {
  const id = useId()
  const value = obj[field.key]
  return (
    <div>
      <label htmlFor={id} className={label}>
        {field.label}
        {field.optional ? <span className="text-muted/70"> (اختياري)</span> : null}
      </label>
      <input
        id={id}
        type="number"
        min={0}
        dir="ltr"
        value={typeof value === 'number' ? value : ''}
        onChange={(e) => {
          const v = e.target.value
          update((o) => setKey(o, field.key, v === '' ? (field.optional ? undefined : 0) : Number(v)))
        }}
        className={`${input} max-w-40`}
      />
      <Hint>{field.hint}</Hint>
    </div>
  )
}

function SelectField({ field, obj, update }: Props<'select'>) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className={label}>
        {field.label}
      </label>
      <select
        id={id}
        value={str(obj[field.key])}
        onChange={(e) => {
          const v = e.target.value
          if (field.resets) {
            const hasData = Object.keys(field.resets).some((k) => asList(obj[k]).length > 0)
            if (hasData && !window.confirm('تغيير هذا الخيار يمسح عناصر المجموعة. متأكد؟')) return
          }
          update((o) => {
            let next = setKey(o, field.key, v)
            if (field.resets && o[field.key] !== v)
              for (const [k, reset] of Object.entries(field.resets))
                next = setKey(next, k, structuredClone(reset))
            return next
          })
        }}
        className={`${input} max-w-xs`}
      >
        {field.options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <Hint>{field.hint}</Hint>
    </div>
  )
}

function CheckboxField({ field, obj, update }: Props<'checkbox'>) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
      <input
        type="checkbox"
        checked={obj[field.key] === true}
        onChange={(e) => update((o) => setKey(o, field.key, e.target.checked ? true : undefined))}
        className="size-4 accent-[var(--primary)]"
      />
      {field.label}
    </label>
  )
}

function TagsField({ field, obj, update }: Props<'tags'>) {
  const id = useId()
  const tags = asList(obj[field.key]).filter((t): t is string => typeof t === 'string')
  const [text, setText] = useState(tags.join(', '))
  const commit = () => {
    const next = text
      .split(/[,،]/)
      .map((t) => t.trim())
      .filter(Boolean)
    update((o) => setKey(o, field.key, next))
  }
  return (
    <div>
      <label htmlFor={id} className={label}>
        {field.label}
      </label>
      <input
        id={id}
        dir="ltr"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={commit}
        className={input}
      />
      {tags.length ? (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <li key={t} dir="ltr" className="rounded-md bg-accent/10 px-2 py-0.5 text-xs text-accent">
              {t}
            </li>
          ))}
        </ul>
      ) : null}
      <Hint>{field.hint}</Hint>
    </div>
  )
}

function RowActions({
  index,
  count,
  onMove,
  onRemove,
}: {
  index: number
  count: number
  onMove: (to: number) => void
  onRemove: () => void
}) {
  return (
    <div className="flex shrink-0 items-center gap-0.5">
      <button
        type="button"
        onClick={() => onMove(index - 1)}
        disabled={index === 0}
        className={`${btnGhost} px-2`}
        aria-label="تحريك لفوق"
        title="تحريك لفوق"
      >
        <ArrowUp className="size-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => onMove(index + 1)}
        disabled={index === count - 1}
        className={`${btnGhost} px-2`}
        aria-label="تحريك لتحت"
        title="تحريك لتحت"
      >
        <ArrowDown className="size-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => window.confirm('حذف هذا العنصر؟') && onRemove()}
        className={`${btnDanger} px-2`}
        aria-label="حذف"
        title="حذف"
      >
        <Trash2 className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}

function LocalizedListField({ field, obj, update }: Props<'localizedList'>) {
  const id = useId()
  const items = asList(obj[field.key]).map(asObj)
  const change = (fn: (list: Obj[]) => Obj[]) =>
    update((o) => setKey(o, field.key, fn(asList(o[field.key]).map(asObj))))
  return (
    <div>
      <p id={id} className={label}>
        {field.label}
      </p>
      <ol className="grid grid-cols-[minmax(0,1fr)] gap-3">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 rounded-xl border border-border bg-bg/40 p-3">
            <span className="mt-2 w-5 shrink-0 text-center text-xs text-muted">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <LocalizedInputs
                labelledBy={id}
                multiline={field.multiline}
                value={item}
                onChange={(lang, v) =>
                  change((l) => l.map((x, j) => (j === i ? { ar: '', en: '', ...x, [lang]: v } : x)))
                }
              />
            </div>
            <RowActions
              index={i}
              count={items.length}
              onMove={(to) => change((l) => move(l, i, to))}
              onRemove={() => change((l) => l.filter((_, j) => j !== i))}
            />
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => change((l) => [...l, { ar: '', en: '' }])}
        className={`${btnSecondary} mt-3`}
      >
        <Plus className="size-4" aria-hidden="true" />
        {field.addLabel}
      </button>
      <Hint>{field.hint}</Hint>
    </div>
  )
}

function validFile(file: File, types: string[]): string {
  if (!types.includes(file.type)) return 'نوع الملف غير مدعوم.'
  if (file.size > MAX_UPLOAD_BYTES) return 'الملف أكبر من 10 ميقا.'
  return ''
}

const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp']

function ImageField({ field, obj, update }: Props<'image'>) {
  const { backend } = useAdmin()
  const picker = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [pending, setPending] = useState<File | null>(null)
  const value = str(obj[field.key])
  const thumb = field.thumbKey ? str(obj[field.thumbKey]) : ''

  const upload = async (file: File, boxes: Box[] = []) => {
    setBusy(true)
    setError('')
    try {
      const main = await prepareImage(file, field.maxWidth, boxes)
      const url = await backend.upload(main, field.folder, extensionOf(main))
      let thumbUrl: string | undefined
      if (field.thumbKey) {
        const small = await prepareImage(file, 640, boxes, 0.8)
        thumbUrl = await backend.upload(small, field.folder, extensionOf(small))
      }
      update((o) => {
        const next = setKey(o, field.key, url)
        return field.thumbKey ? setKey(next, field.thumbKey, thumbUrl) : next
      })
    } catch (e) {
      setError(`تعذر رفع الصورة: ${e instanceof Error ? e.message : ''}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <p className={label}>
        {field.label}
        {field.optional ? <span className="text-muted/70"> (اختياري)</span> : null}
      </p>
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex h-32 w-48 items-center justify-center overflow-hidden rounded-xl border border-border bg-bg">
          {value ? (
            <img src={assetUrl(thumb || value)} alt="" className="size-full object-contain" />
          ) : (
            <ImagePlus className="size-8 text-muted" aria-hidden="true" />
          )}
        </div>
        <div className="flex flex-col gap-2">
          <input
            ref={picker}
            type="file"
            accept={IMAGE_TYPES.join(',')}
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              e.target.value = ''
              if (!file) return
              const problem = validFile(file, IMAGE_TYPES)
              if (problem) return setError(problem)
              if (field.mask) setPending(file)
              else void upload(file)
            }}
          />
          <button
            type="button"
            onClick={() => picker.current?.click()}
            disabled={busy}
            className={btnSecondary}
          >
            {busy ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Upload className="size-4" aria-hidden="true" />
            )}
            {value ? 'تغيير الصورة' : 'رفع صورة'}
          </button>
          {value && field.optional ? (
            <button
              type="button"
              onClick={() =>
                update((o) => {
                  const next = setKey(o, field.key, undefined)
                  return field.thumbKey ? setKey(next, field.thumbKey, undefined) : next
                })
              }
              className={btnDanger}
            >
              <Trash2 className="size-4" aria-hidden="true" /> إزالة
            </button>
          ) : null}
        </div>
      </div>
      <Hint>{field.hint}</Hint>
      <Message>{error}</Message>
      {pending ? (
        <MaskEditor
          file={pending}
          onCancel={() => setPending(null)}
          onDone={(boxes) => {
            const file = pending
            setPending(null)
            void upload(file, boxes)
          }}
        />
      ) : null}
    </div>
  )
}

function IconField({ field, obj, update }: Props<'icon'>) {
  const { backend } = useAdmin()
  const id = useId()
  const picker = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const value = str(obj[field.key])
  const uploaded = value.includes('/')

  const upload = async (file: File) => {
    setBusy(true)
    setError('')
    try {
      const icon = await prepareImage(file, 128)
      const url = await backend.upload(icon, 'icons', extensionOf(icon))
      update((o) => setKey(o, field.key, url))
    } catch (e) {
      setError(`تعذر رفع الشعار: ${e instanceof Error ? e.message : ''}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <label htmlFor={id} className={label}>
        {field.label}
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-lg bg-white p-1.5">
          {value ? <img src={techIconUrl(value)} alt="" className="size-full object-contain" /> : null}
        </span>
        <select
          id={id}
          value={uploaded ? '__uploaded' : value}
          onChange={(e) =>
            e.target.value !== '__uploaded' && update((o) => setKey(o, field.key, e.target.value))
          }
          className={`${input} max-w-48`}
          dir="ltr"
        >
          {uploaded ? <option value="__uploaded">شعار مرفوع</option> : null}
          {BUNDLED_ICONS.map((icon) => (
            <option key={icon} value={icon}>
              {icon.replace('.svg', '')}
            </option>
          ))}
        </select>
        <input
          ref={picker}
          type="file"
          accept={IMAGE_TYPES.join(',')}
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            e.target.value = ''
            if (!file) return
            const problem = validFile(file, IMAGE_TYPES)
            if (problem) setError(problem)
            else void upload(file)
          }}
        />
        <button
          type="button"
          onClick={() => picker.current?.click()}
          disabled={busy}
          className={btnSecondary}
        >
          {busy ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Upload className="size-4" aria-hidden="true" />
          )}
          رفع شعار
        </button>
      </div>
      <Message>{error}</Message>
    </div>
  )
}

function FileField({ field, obj, update }: Props<'file'>) {
  const { backend } = useAdmin()
  const picker = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const value = str(obj[field.key])

  const upload = async (file: File) => {
    setBusy(true)
    setError('')
    try {
      const url = await backend.upload(file, field.folder, field.extension)
      update((o) => setKey(o, field.key, url))
    } catch (e) {
      setError(`تعذر رفع الملف: ${e instanceof Error ? e.message : ''}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <p className={label}>{field.label}</p>
      <div className="flex flex-wrap items-center gap-3">
        {value ? (
          <a href={assetUrl(value)} target="_blank" rel="noopener noreferrer" className={btnGhost}>
            <FileText className="size-4 text-accent" aria-hidden="true" /> عرض الملف الحالي
          </a>
        ) : null}
        <input
          ref={picker}
          type="file"
          accept={field.accept}
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            e.target.value = ''
            if (!file) return
            const problem = validFile(file, field.accept.split(','))
            if (problem) setError(problem)
            else void upload(file)
          }}
        />
        <button
          type="button"
          onClick={() => picker.current?.click()}
          disabled={busy}
          className={btnSecondary}
        >
          {busy ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Upload className="size-4" aria-hidden="true" />
          )}
          {value ? 'استبدال الملف' : 'رفع ملف'}
        </button>
      </div>
      <Message>{error}</Message>
    </div>
  )
}

function GroupField({ field, obj, update }: Props<'group'>) {
  return (
    <fieldset className="rounded-2xl border border-border p-4 sm:p-5">
      <legend className="px-2 text-sm font-semibold">{field.label}</legend>
      <Fields
        fields={field.fields}
        obj={asObj(obj[field.key])}
        update={(fn) => update((o) => setKey(o, field.key, fn(asObj(o[field.key]))))}
      />
    </fieldset>
  )
}

function ListField({ field, obj, update }: Props<'list'>) {
  const items = asList(obj[field.key]).map(asObj)
  const keyOf = (item: Obj, i: number) =>
    typeof item.id === 'string' && field.key !== 'social' ? item.id : `#${i}`
  const [open, setOpen] = useState<Set<string>>(new Set())
  const change = (fn: (list: Obj[]) => Obj[]) =>
    update((o) => setKey(o, field.key, fn(asList(o[field.key]).map(asObj))))
  const toggle = (k: string) =>
    setOpen((s) => {
      const next = new Set(s)
      if (next.has(k)) next.delete(k)
      else next.add(k)
      return next
    })

  return (
    <div>
      <p className="mb-3 text-sm font-semibold">
        {field.label} <span className="text-xs font-normal text-muted">({items.length})</span>
      </p>
      <ol className="grid grid-cols-[minmax(0,1fr)] gap-3">
        {items.map((item, i) => {
          const k = keyOf(item, i)
          const isOpen = open.has(k)
          return (
            <li key={k} className="rounded-2xl border border-border bg-bg/40">
              <div className="flex items-center gap-2 p-2 ps-3">
                <button
                  type="button"
                  onClick={() => toggle(k)}
                  aria-expanded={isOpen}
                  className="flex min-w-0 flex-1 items-center gap-2 rounded-lg py-1.5 text-start text-sm font-medium"
                >
                  <ChevronDown
                    className={`size-4 shrink-0 text-muted transition ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{field.itemTitle(item, i)}</span>
                </button>
                <RowActions
                  index={i}
                  count={items.length}
                  onMove={(to) => change((l) => move(l, i, to))}
                  onRemove={() => change((l) => l.filter((_, j) => j !== i))}
                />
              </div>
              {isOpen ? (
                <div className="border-t border-border p-4">
                  <Fields
                    fields={field.fields}
                    obj={item}
                    update={(fn) => change((l) => l.map((x, j) => (j === i ? fn(x) : x)))}
                  />
                </div>
              ) : null}
            </li>
          )
        })}
      </ol>
      <button
        type="button"
        onClick={() => {
          const item = field.newItem(items)
          change((l) => [...l, item])
          setOpen((s) => new Set(s).add(keyOf(item, items.length)))
        }}
        className={`${btnSecondary} mt-3`}
      >
        <Plus className="size-4" aria-hidden="true" />
        {field.addLabel}
      </button>
      <Hint>{field.hint}</Hint>
    </div>
  )
}
