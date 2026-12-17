// Small helpers for editing plain JSON objects without changing them in place.

export type Obj = Record<string, unknown>

export function asObj(value: unknown): Obj {
  return typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Obj) : {}
}

export function asList(value: unknown): unknown[] {
  return Array.isArray(value) ? value : []
}

/** Copy of `obj` with `key` set; `undefined` removes the key (for optional fields). */
export function setKey(obj: Obj, key: string, value: unknown): Obj {
  const next = { ...obj }
  if (value === undefined) delete next[key]
  else next[key] = value
  return next
}

export function move<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list
  const next = [...list]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item as T)
  return next
}

/** Short random id for new list items. */
export function newId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`
}

export const emptyText = () => ({ ar: '', en: '' })
