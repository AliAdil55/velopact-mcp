/**
 * Minimal deterministic Markdown-to-PDF converter (zero dependencies, pure JS).
 * Runs strictly on the user's machine inside velopact-mcp before local AES-256-GCM encryption.
 * Produces a valid single- or multi-page PDF-1.4 document using Type1 Helvetica fonts.
 */

function escapePdfText(str) {
  return String(str)
    .replace(/[^\x20-\x7e]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
}

function wrapLine(text, maxChars) {
  const words = text.split(/\s+/).filter(Boolean)
  if (words.length === 0) return ['']
  const out = []
  let cur = ''
  for (const w of words) {
    if (!cur) {
      cur = w
    } else if (cur.length + 1 + w.length <= maxChars) {
      cur += ' ' + w
    } else {
      out.push(cur)
      cur = w
    }
  }
  if (cur) out.push(cur)
  return out
}

export function markdownToPdfBytes(markdown, title = 'Document') {
  const rawLines = String(markdown || '').replace(/\r\n/g, '\n').split('\n')
  const styledLines = []

  if (title && title.trim()) {
    styledLines.push({ font: 'F2', size: 16, text: title.trim() })
    styledLines.push({ font: 'F1', size: 10, text: '' })
  }

  for (const raw of rawLines) {
    const trimmed = raw.trim()
    if (!trimmed) {
      styledLines.push({ font: 'F1', size: 10, text: '' })
      continue
    }
    const hMatch = /^(#{1,3})\s+(.*)$/.exec(trimmed)
    if (hMatch) {
      const level = hMatch[1].length
      const size = level === 1 ? 15 : level === 2 ? 13 : 11.5
      for (const wrapped of wrapLine(hMatch[2], 70)) {
        styledLines.push({ font: 'F2', size, text: wrapped })
      }
      continue
    }
    const clean = trimmed
      .replace(/^[-*]\s+/, '- ')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/__(.*?)__/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
    for (const wrapped of wrapLine(clean, 86)) {
      styledLines.push({ font: 'F1', size: 10.5, text: wrapped })
    }
  }

  // Paginate lines (Letter 612 x 792 pt, margins 54 pt)
  const pages = []
  let currentOps = []
  let y = 738

  const flushPage = () => {
    if (currentOps.length === 0) currentOps.push('BT /F1 10 Tf 54 738 Td () Tj ET')
    pages.push(currentOps.join('\n'))
    currentOps = []
    y = 738
  }

  for (const line of styledLines) {
    const leading = line.size >= 14 ? 22 : line.size >= 12 ? 18 : 14.5
    if (y - leading < 60) {
      flushPage()
    }
    if (line.text) {
      currentOps.push(`BT /${line.font} ${line.size} Tf 54 ${y.toFixed(1)} Td (${escapePdfText(line.text)}) Tj ET`)
    }
    y -= leading
  }
  flushPage()

  // Assemble PDF objects:
  // 1: Catalog, 2: Pages, 3: Helvetica, 4: Helvetica-Bold,
  // then for each page i: (5 + 2*i) = Page, (6 + 2*i) = Content stream
  const objects = []
  const pageObjNums = pages.map((_, i) => 5 + i * 2)

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')
  objects.push(
    `2 0 obj\n<< /Type /Pages /Count ${pages.length} /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(' ')}] >>\nendobj\n`,
  )
  objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n')
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n')

  for (let i = 0; i < pages.length; i += 1) {
    const pageNum = 5 + i * 2
    const contentNum = 6 + i * 2
    const stream = pages[i]
    const streamBytes = Buffer.byteLength(stream, 'utf8')
    objects.push(
      `${pageNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNum} 0 R >>\nendobj\n`,
    )
    objects.push(
      `${contentNum} 0 obj\n<< /Length ${streamBytes} >>\nstream\n${stream}\nendstream\nendobj\n`,
    )
  }

  const parts = ['%PDF-1.4\n']
  const offsets = [0]
  let offset = Buffer.byteLength(parts[0], 'utf8')

  for (const obj of objects) {
    offsets.push(offset)
    parts.push(obj)
    offset += Buffer.byteLength(obj, 'utf8')
  }

  const xrefOffset = offset
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  for (let i = 1; i <= objects.length; i += 1) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
  }
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  parts.push(xref, trailer)

  return new Uint8Array(Buffer.from(parts.join(''), 'utf8'))
}
