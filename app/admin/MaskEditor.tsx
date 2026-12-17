import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Check, EyeOff, Undo2, X } from 'lucide-react'
import { drawBoxes, type Box } from './media'
import { btnGhost, btnPrimary, btnSecondary } from './ui'

/**
 * Lets the admin drag boxes over private details (national ID, verification
 * codes) before a certificate image is uploaded. The boxes are painted into the
 * uploaded file itself, so the hidden text never leaves this device.
 */
export function MaskEditor({
  file,
  onCancel,
  onDone,
}: {
  file: Blob
  onCancel: () => void
  onDone: (boxes: Box[]) => void
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [bitmap, setBitmap] = useState<ImageBitmap | null>(null)
  const [boxes, setBoxes] = useState<Box[]>([])
  const [drawing, setDrawing] = useState<Box | null>(null)
  const start = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    let current: ImageBitmap | null = null
    let cancelled = false
    void createImageBitmap(file).then((b) => {
      if (cancelled) return b.close()
      current = b
      setBitmap(b)
    })
    return () => {
      cancelled = true
      current?.close()
    }
  }, [file])

  useEffect(() => {
    const c = canvas.current
    const ctx = c?.getContext('2d')
    if (!c || !ctx || !bitmap) return
    c.width = bitmap.width
    c.height = bitmap.height
    ctx.drawImage(bitmap, 0, 0)
    drawBoxes(ctx, drawing ? [...boxes, drawing] : boxes)
  }, [bitmap, boxes, drawing])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  const point = (e: PointerEvent<HTMLCanvasElement>) => {
    const c = e.currentTarget
    const r = c.getBoundingClientRect()
    return { x: ((e.clientX - r.left) * c.width) / r.width, y: ((e.clientY - r.top) * c.height) / r.height }
  }
  const boxFrom = (a: { x: number; y: number }, b: { x: number; y: number }): Box => ({
    x: Math.min(a.x, b.x),
    y: Math.min(a.y, b.y),
    w: Math.abs(a.x - b.x),
    h: Math.abs(a.y - b.y),
  })

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="إخفاء أجزاء من الصورة"
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 p-4 backdrop-blur"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 pb-3">
        <div>
          <h2 className="flex items-center gap-2 font-bold">
            <EyeOff className="size-5 text-accent" aria-hidden="true" />
            غطِّ المعلومات الخاصة
          </h2>
          <p className="mt-1 text-sm text-muted">
            اسحب مربع فوق رقم الهوية وأي رمز تحقق. تقدر تسوي أكثر من مربع.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setBoxes((b) => b.slice(0, -1))}
            disabled={!boxes.length}
            className={btnGhost}
          >
            <Undo2 className="size-4" aria-hidden="true" /> تراجع
          </button>
          <button type="button" onClick={onCancel} className={btnSecondary}>
            <X className="size-4" aria-hidden="true" /> إلغاء
          </button>
          <button type="button" onClick={() => onDone(boxes)} disabled={!bitmap} className={btnPrimary}>
            <Check className="size-4" aria-hidden="true" />
            {boxes.length ? `رفع مع إخفاء ${boxes.length}` : 'رفع بدون إخفاء'}
          </button>
        </div>
      </div>
      <div className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center overflow-auto rounded-xl bg-black/40">
        <canvas
          ref={canvas}
          className="max-h-full max-w-full cursor-crosshair touch-none"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            start.current = point(e)
            setDrawing({ ...start.current, w: 0, h: 0 })
          }}
          onPointerMove={(e) => start.current && setDrawing(boxFrom(start.current, point(e)))}
          onPointerUp={(e) => {
            if (start.current) {
              const box = boxFrom(start.current, point(e))
              if (box.w > 6 && box.h > 6) setBoxes((b) => [...b, box])
            }
            start.current = null
            setDrawing(null)
          }}
        />
      </div>
    </div>
  )
}
