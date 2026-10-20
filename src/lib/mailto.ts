export function buildMailto(email: string, subject: string, body: string) {
  // O padrão do mailto pede quebras de linha CRLF.
  const crlfBody = body.replace(/\r?\n/g, "\r\n")
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(crlfBody)}`
}
