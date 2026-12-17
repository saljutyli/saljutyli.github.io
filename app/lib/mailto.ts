/** Builds a mailto: link with the visitor's message ready to send. */
export function buildMailto(
  to: string,
  f: { name: string; email: string; subject: string; message: string },
) {
  const body = `${f.message.trim()}\n\n— ${f.name.trim()} <${f.email.trim()}>`
  return `mailto:${to}?subject=${encodeURIComponent(f.subject.trim())}&body=${encodeURIComponent(body)}`
}
