// Image handling in the browser, before upload. Re-drawing the image also drops
// its hidden metadata (camera, GPS location).

export interface Box {
  x: number
  y: number
  w: number
  h: number
}

async function encode(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', quality))
  if (!blob) throw new Error('could not encode the image')
  return blob
}

/** Draws covered boxes (in image pixels) the same way as the published certificates. */
export function drawBoxes(ctx: CanvasRenderingContext2D, boxes: Box[], scale = 1) {
  for (const b of boxes) {
    const x = b.x * scale
    const y = b.y * scale
    const w = b.w * scale
    const h = b.h * scale
    const r = Math.min(12 * scale, h / 3, w / 3)
    ctx.fillStyle = '#E2E8F0'
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, r)
    ctx.fill()
    const dots = Math.max(3, Math.min(10, Math.round(w / (18 * scale))))
    const step = w / (dots + 1)
    ctx.fillStyle = '#94A3B8'
    for (let i = 1; i <= dots; i++) {
      ctx.beginPath()
      ctx.arc(x + step * i, y + h / 2, Math.max(1.5, Math.min(5 * scale, h / 6)), 0, Math.PI * 2)
      ctx.fill()
    }
  }
}

/**
 * Re-encodes an image as WebP no wider than `maxWidth`, with optional covered boxes.
 * Browsers that cannot write WebP fall back to PNG; check `blob.type`.
 */
export async function prepareImage(
  source: Blob,
  maxWidth: number,
  boxes: Box[] = [],
  quality = 0.85,
): Promise<Blob> {
  const bitmap = await createImageBitmap(source)
  const scale = Math.min(1, maxWidth / bitmap.width)
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas is not available')
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  drawBoxes(ctx, boxes, scale)
  return encode(canvas, quality)
}

export function extensionOf(blob: Blob): string {
  if (blob.type === 'image/webp') return 'webp'
  if (blob.type === 'image/jpeg') return 'jpg'
  if (blob.type === 'application/pdf') return 'pdf'
  return 'png'
}

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024
