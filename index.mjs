#!/usr/bin/env node
/**
 * Velopact MCP stdio-to-Streamable-HTTP bridge (zero dependencies, Node 18+).
 * Connects any local stdio MCP client (Claude Desktop, Cursor, Windsurf, Antigravity)
 * directly to the live Velopact Remote MCP Server.
 */
import readline from 'node:readline'

const ENDPOINT = process.env.VELOPACT_MCP_URL || 'https://velopact.com/mcp'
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

    const res = await fetch(ENDPOINT, {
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
      process.stdout.write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: parsed.id,
          error: { code: -32000, message: err instanceof Error ? err.message : 'Network error' },
        }) + '\n',
      )
    }
  }
})
