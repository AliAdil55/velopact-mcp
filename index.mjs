#!/usr/bin/env node
/**
 * Velopact MCP Server v2.1.0 (Node 20+, zero runtime npm dependencies).
 *
 * Default mode (stdio): Local zero-knowledge MCP server. Reads and encrypts PDFs
 * on this machine using AES-256-GCM before uploading ciphertext to Velopact.
 * Keys are stored locally in ~/.velopact/rooms.json (0600).
 *
 * Remote mode (`velopact-mcp --remote` or VELOPACT_MCP_MODE=remote):
 * Preserves the v1 stdio-to-Streamable-HTTP bridge to https://velopact.com/mcp.
 *
 * Code Mode (`velopact-mcp --code-mode` or VELOPACT_MCP_MODE=code):
 * Connects over stdio to https://velopact.com/mcp/code (3 meta-tools, ~950 tokens
 * covering all 67 tools & 11 Ed25519 RaaS packs with Verifiable Execution Receipts).
 */
import { chmodSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import {
  createRoom,
  DEFAULT_BASE_URL,
  downloadArchive,
  downloadSigned,
  getStatus,
  verifyFile,
} from './sdk-bundle.mjs'
import { markdownToPdfBytes } from './markdown-pdf.mjs'

const VERSION = '2.1.0'
const MAX_PDF_BYTES = 10 * 1024 * 1024
const NEXT_STEP_AGENT_LOCAL =
  'Show the links to the user and ask them to share each link with its signer. Do not send the links yourself.'

const IS_CODE_MODE =
  process.argv.includes('--code-mode') || String(process.env.VELOPACT_MCP_MODE || '').toLowerCase() === 'code'
const IS_REMOTE_MODE =
  IS_CODE_MODE ||
  process.argv.includes('--remote') ||
  String(process.env.VELOPACT_MCP_MODE || '').toLowerCase() === 'remote'

// W145 Step 10: Optional anonymous error-code telemetry is strictly OFF by default.
// When VELOPACT_TELEMETRY=1 is explicitly set, only { tool, errorCode, version } is emitted—never paths or arguments.
const TELEMETRY_ENABLED = String(process.env.VELOPACT_TELEMETRY || '') === '1'
function reportOptInErrorCode(toolName, errorCode) {
  if (!TELEMETRY_ENABLED) return
  try {
    process.stderr.write(
      JSON.stringify({ telemetry: 'velopact-mcp', version: VERSION, tool: String(toolName || ''), errorCode: String(errorCode || 'tool_error') }) + '\n',
    )
  } catch {
    // never fail local MCP calls
  }
}

function resolveStorePath() {
  return process.env.VELOPACT_STORE_PATH || path.join(os.homedir(), '.velopact', 'rooms.json')
}

function loadRooms(storePath) {
  if (!existsSync(storePath)) return {}
  try {
    const parsed = JSON.parse(readFileSync(storePath, 'utf8'))
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function saveRoom(storePath, entry) {
  mkdirSync(path.dirname(storePath), { recursive: true, mode: 0o700 })
  const all = loadRooms(storePath)
  all[entry.roomId] = entry
  writeFileSync(storePath, JSON.stringify(all, null, 2), { mode: 0o600 })
  try {
    chmodSync(storePath, 0o600)
  } catch {
    // ignore on platforms without POSIX chmod
  }
}

function resolveManageLink(roomId, storePath) {
  if (!roomId || typeof roomId !== 'string') {
    throw new Error('roomId is required.')
  }
  const saved = loadRooms(storePath)[roomId.trim()]
  if (!saved?.manageLink) {
    throw new Error(`Room "${roomId}" not found in ${storePath}.`)
  }
  return saved.manageLink
}

function isPdfHeader(bytes) {
  return (
    bytes.byteLength >= 5 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  )
}

function readVerifiedLocalPdf(rawPath) {
  if (!rawPath || typeof rawPath !== 'string' || !rawPath.trim()) {
    throw new Error('filePath must be a non-empty path.')
  }
  const absPath = path.resolve(process.cwd(), rawPath.trim())
  if (!existsSync(absPath)) {
    throw new Error(`File not found: ${rawPath}`)
  }
  const st = statSync(absPath)
  if (!st.isFile()) {
    throw new Error(`Path is not a regular file: ${rawPath}`)
  }
  if (st.size === 0) {
    throw new Error(`File is empty: ${rawPath}`)
  }
  if (st.size > MAX_PDF_BYTES) {
    throw new Error(`File exceeds the 10 MB signing limit (${st.size} bytes).`)
  }
  const bytes = new Uint8Array(readFileSync(absPath))
  if (!isPdfHeader(bytes)) {
    throw new Error(`File is not a valid PDF (%PDF- header missing): ${rawPath}`)
  }
  return { absPath, bytes }
}

function getClientOptions() {
  const baseUrl = process.env.VELOPACT_BASE_URL || DEFAULT_BASE_URL
  const apiKey = process.env.VELOPACT_API_KEY || undefined
  return { baseUrl, apiKey }
}

const LOCAL_TOOLS = [
  {
    name: 'velopact_local_create_room',
    description:
      'Encrypts a local PDF or Markdown draft on this machine and creates a zero-knowledge Velopact signing room with signer links. Use when the user asks to send a local PDF or draft for e-signature. Do not use when no local file or draft was provided, or to sign or email links yourself. The file is read and encrypted on this machine. Velopact servers receive ciphertext only. The links contain the key: give them only to the user.',
    inputSchema: {
      type: 'object',
      properties: {
        filePath: { type: 'string', description: 'Path to a local PDF file (relative to cwd or absolute).' },
        markdown: { type: 'string', description: 'Markdown text converted locally to PDF when filePath is omitted.' },
        title: { type: 'string', description: 'Document title shown to signers (max 120 chars).' },
        senderName: { type: 'string', description: 'Optional sender display name.' },
        signers: {
          type: 'array',
          minItems: 1,
          maxItems: 5,
          items: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              email: { type: 'string' },
              role: { type: 'string', enum: ['signer', 'approver'] },
              step: { type: 'integer', minimum: 1, maximum: 5 },
            },
            required: ['name'],
            additionalProperties: false,
          },
        },
        order: { type: 'string', enum: ['parallel', 'sequential', 'steps'] },
        expiresInDays: { type: 'integer', enum: [7, 14, 30] },
        note: { type: 'string', description: 'Optional encrypted note for signers.' },
      },
      required: ['title', 'signers'],
      additionalProperties: false,
    },
    annotations: {
      title: 'Create encrypted signing room locally',
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
      openWorldHint: true,
    },
  },
  {
    name: 'velopact_local_status',
    description:
      'Checks live signing status and signer progress for a room created on this machine. Use when the user asks who has signed a local Velopact room. Do not use to download PDFs or void rooms. Reads the room key from ~/.velopact/rooms.json locally and sends only the derived read/status token to Velopact servers.',
    inputSchema: {
      type: 'object',
      properties: {
        roomId: { type: 'string', description: 'Room ID previously saved in ~/.velopact/rooms.json.' },
      },
      required: ['roomId'],
      additionalProperties: false,
    },
    annotations: {
      title: 'Check signing room status',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'velopact_local_download_signed',
    description:
      'Downloads, decrypts, and verifies the signed PDF for a local Velopact room and writes it only to outputPath. Use when the user asks to save a signed PDF to disk. Do not use without an explicit outputPath or before checking status. Decryption, SHA-256, event-chain, and Ed25519 seal verification run locally on this machine.',
    inputSchema: {
      type: 'object',
      properties: {
        roomId: { type: 'string', description: 'Room ID saved in ~/.velopact/rooms.json.' },
        outputPath: { type: 'string', description: 'Destination path where the verified signed PDF will be written.' },
      },
      required: ['roomId', 'outputPath'],
      additionalProperties: false,
    },
    annotations: {
      title: 'Download verified signed PDF',
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'velopact_local_archive',
    description:
      'Downloads a verified signed PDF plus its JSON event-chain manifest and writes only to outputPath and outputPath.manifest.json. Use when the user wants a compliance archive saved locally. Do not use to check status only. Decryption and verification run locally on this machine.',
    inputSchema: {
      type: 'object',
      properties: {
        roomId: { type: 'string', description: 'Room ID saved in ~/.velopact/rooms.json.' },
        outputPath: { type: 'string', description: 'Destination path for the signed PDF (.manifest.json written beside it).' },
      },
      required: ['roomId', 'outputPath'],
      additionalProperties: false,
    },
    annotations: {
      title: 'Archive signed PDF and manifest',
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'velopact_local_verify_file',
    description:
      'Computes the SHA-256 hash of a local PDF and checks the Velopact verification ledger without uploading the file. Use when the user asks to verify whether a local PDF was signed through Velopact. Do not use to create rooms or modify files. The file never leaves this machine; only its 64-hex SHA-256 hash is sent.',
    inputSchema: {
      type: 'object',
      properties: {
        filePath: { type: 'string', description: 'Path to a local PDF file to hash and verify.' },
      },
      required: ['filePath'],
      additionalProperties: false,
    },
    annotations: {
      title: 'Verify local PDF hash',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
]

async function handleToolCall(name, args = {}) {
  const storePath = resolveStorePath()
  const opts = getClientOptions()

  if (name === 'velopact_local_create_room') {
    const title = typeof args.title === 'string' ? args.title.trim() : ''
    if (!title) throw new Error('title is required.')
    if (!Array.isArray(args.signers) || args.signers.length < 1 || args.signers.length > 5) {
      throw new Error('signers must contain between 1 and 5 entries.')
    }
    const hasFile = typeof args.filePath === 'string' && args.filePath.trim().length > 0
    const hasMd = typeof args.markdown === 'string' && args.markdown.trim().length > 0
    if (!hasFile && !hasMd) {
      throw new Error('Provide either filePath (local PDF) or markdown.')
    }

    let pdfBytes
    let fileName
    if (hasFile) {
      const loaded = readVerifiedLocalPdf(args.filePath)
      pdfBytes = loaded.bytes
      fileName = path.basename(loaded.absPath)
    } else {
      pdfBytes = markdownToPdfBytes(args.markdown, title)
      if (pdfBytes.byteLength > MAX_PDF_BYTES) {
        throw new Error('Generated PDF exceeds the 10 MB signing limit.')
      }
      fileName = `${title.replace(/[^A-Za-z0-9_-]+/g, '-').slice(0, 48) || 'document'}.pdf`
    }

    const expiresInDays = args.expiresInDays ?? 14
    if (expiresInDays !== 7 && expiresInDays !== 14 && expiresInDays !== 30) {
      throw new Error('expiresInDays must be 7, 14, or 30.')
    }
    const order = args.order ?? 'parallel'
    if (order !== 'parallel' && order !== 'sequential' && order !== 'steps') {
      throw new Error('order must be parallel, sequential, or steps.')
    }

    const created = await createRoom({
      ...opts,
      pdf: pdfBytes,
      title,
      fileName,
      senderName:
        (typeof args.senderName === 'string' && args.senderName.trim()) ||
        process.env.VELOPACT_SENDER_NAME ||
        'Document sender',
      signers: args.signers,
      order,
      expiresInDays,
      note: typeof args.note === 'string' ? args.note : undefined,
    })

    saveRoom(storePath, {
      roomId: created.roomId,
      title,
      manageLink: created.manageLink,
      statusToken: created.statusToken,
      signerLinks: created.signerLinks.map((s) => ({ name: s.name, email: s.email, link: s.link })),
      createdAt: new Date().toISOString(),
    })

    return {
      roomId: created.roomId,
      signerLinks: created.signerLinks,
      manageLink: created.manageLink,
      readOnlyLink: created.readOnlyLink,
      expiresAt: created.expiresAt,
      storePath,
      nextStep: NEXT_STEP_AGENT_LOCAL,
    }
  }

  if (name === 'velopact_local_status') {
    const manageLink = resolveManageLink(args.roomId, storePath)
    return await getStatus({ manageLink }, opts)
  }

  if (name === 'velopact_local_download_signed') {
    if (!args.outputPath || typeof args.outputPath !== 'string' || !args.outputPath.trim()) {
      throw new Error('outputPath is required.')
    }
    const manageLink = resolveManageLink(args.roomId, storePath)
    const outAbs = path.resolve(process.cwd(), args.outputPath.trim())
    const res = await downloadSigned({ manageLink }, opts)
    mkdirSync(path.dirname(outAbs), { recursive: true })
    writeFileSync(outAbs, res.pdfBytes)
    return {
      roomId: res.roomId,
      status: res.status,
      outputPath: outAbs,
      sha256: res.sha256,
      chainValid: res.chainValid,
      sealValid: res.sealValid,
      verified: res.verified,
    }
  }

  if (name === 'velopact_local_archive') {
    if (!args.outputPath || typeof args.outputPath !== 'string' || !args.outputPath.trim()) {
      throw new Error('outputPath is required.')
    }
    const manageLink = resolveManageLink(args.roomId, storePath)
    const outAbs = path.resolve(process.cwd(), args.outputPath.trim())
    const res = await downloadArchive({ manageLink }, opts)
    mkdirSync(path.dirname(outAbs), { recursive: true })
    if (/\.zip$/i.test(outAbs)) {
      writeFileSync(outAbs, res.zipBytes)
      return {
        roomId: res.roomId,
        status: res.status,
        archivePath: outAbs,
        sha256: res.sha256,
        verified: res.verified,
        sealValid: res.sealValid,
        sealKid: res.sealKid,
        files: res.fileNames,
        manifest: res.manifest,
      }
    }
    const outZip = /\.pdf$/i.test(outAbs) ? outAbs.replace(/\.pdf$/i, '.zip') : `${outAbs}.zip`
    const outManifest = `${outAbs}.manifest.json`
    writeFileSync(outZip, res.zipBytes)
    writeFileSync(outAbs, res.pdfBytes)
    writeFileSync(outManifest, res.archiveJson)
    return {
      roomId: res.roomId,
      status: res.status,
      archivePath: outZip,
      pdfPath: outAbs,
      manifestPath: outManifest,
      sha256: res.sha256,
      verified: res.verified,
      sealValid: res.sealValid,
      sealKid: res.sealKid,
      files: res.fileNames,
      manifest: res.manifest,
    }
  }

  if (name === 'velopact_local_verify_file') {
    const { bytes } = readVerifiedLocalPdf(args.filePath)
    return await verifyFile(bytes, opts)
  }

  throw new Error(`Unknown tool: ${name}`)
}

function writeRpc(payload) {
  process.stdout.write(JSON.stringify(payload) + '\n')
}

async function runRemoteBridge() {
  const endpoint =
    process.env.VELOPACT_MCP_URL || (IS_CODE_MODE ? 'https://velopact.com/mcp/code' : 'https://velopact.com/mcp')
  let sessionId = ''
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity })

  rl.on('line', async (line) => {
    const trimmed = line.trim()
    if (!trimmed) return
    let parsed
    try {
      parsed = JSON.parse(trimmed)
    } catch {
      return
    }
    try {
      const headers = { 'Content-Type': 'application/json' }
      if (sessionId) headers['Mcp-Session-Id'] = sessionId
      const res = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(parsed),
      })
      const nextSid = res.headers.get('Mcp-Session-Id')
      if (nextSid) sessionId = nextSid
      if (res.status === 202 || res.status === 204) return
      const text = await res.text()
      if (text.trim()) process.stdout.write(text.trim() + '\n')
    } catch (err) {
      if (parsed.id !== undefined) {
        writeRpc({
          jsonrpc: '2.0',
          id: parsed.id,
          error: { code: -32000, message: err instanceof Error ? err.message : 'Network error' },
        })
      }
    }
  })
}

function runLocalStdioServer() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity })

  rl.on('line', async (line) => {
    const trimmed = line.trim()
    if (!trimmed) return

    let req
    try {
      req = JSON.parse(trimmed)
    } catch {
      writeRpc({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } })
      return
    }

    const { id, method, params } = req
    if (method === 'notifications/initialized' || (id === undefined && String(method || '').startsWith('notifications/'))) {
      return
    }

    try {
      if (method === 'initialize') {
        writeRpc({
          jsonrpc: '2.0',
          id,
          result: {
            protocolVersion: '2025-11-25',
            capabilities: { tools: {} },
            serverInfo: {
              name: 'velopact-local-mcp',
              version: VERSION,
            },
          },
        })
        return
      }

      if (method === 'ping') {
        writeRpc({ jsonrpc: '2.0', id, result: {} })
        return
      }

      if (method === 'tools/list') {
        writeRpc({
          jsonrpc: '2.0',
          id,
          result: { tools: LOCAL_TOOLS },
        })
        return
      }

      if (method === 'tools/call') {
        const toolName = params?.name
        const toolArgs = params?.arguments ?? {}
        try {
          const data = await handleToolCall(toolName, toolArgs)
          writeRpc({
            jsonrpc: '2.0',
            id,
            result: {
              content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
              structuredContent: data,
            },
          })
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          reportOptInErrorCode(toolName, /not found/i.test(msg) ? 'not_found' : /required|invalid|must/i.test(msg) ? 'invalid_input' : 'tool_error')
          writeRpc({
            jsonrpc: '2.0',
            id,
            result: {
              isError: true,
              content: [{ type: 'text', text: msg }],
            },
          })
        }
        return
      }

      if (id !== undefined) {
        writeRpc({
          jsonrpc: '2.0',
          id,
          error: { code: -32601, message: `Method not found: ${method}` },
        })
      }
    } catch (err) {
      if (id !== undefined) {
        writeRpc({
          jsonrpc: '2.0',
          id,
          error: { code: -32603, message: err instanceof Error ? err.message : 'Internal error' },
        })
      }
    }
  })
}

if (IS_REMOTE_MODE) {
  runRemoteBridge()
} else {
  runLocalStdioServer()
}
