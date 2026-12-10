import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')

describe('velopact-mcp package integrity', () => {
  it('server.json declares streamable-http remote and npm stdio package', () => {
    const srv = JSON.parse(readFileSync(path.join(root, 'server.json'), 'utf8'))
    assert.equal(srv.name, 'com.velopact/velopact-mcp')
    assert.equal(srv.remotes[0].type, 'streamable-http')
    assert.equal(srv.remotes[0].url, 'https://velopact.com/mcp')
    assert.equal(srv.packages[0].registryType, 'npm')
    assert.equal(srv.packages[0].identifier, 'velopact-mcp')
    assert.equal(srv.packages[0].transport.type, 'stdio')
    assert.equal(srv.packages[0].version, srv.version)
  })

  it('gemini-extension.json uses httpUrl for Streamable HTTP', () => {
    const ext = JSON.parse(readFileSync(path.join(root, 'gemini-extension.json'), 'utf8'))
    assert.equal(ext.mcpServers.velopact.httpUrl, 'https://velopact.com/mcp')
  })

  it('manifest.json conforms to MCPB v0.3 structure', () => {
    const manifest = JSON.parse(readFileSync(path.join(root, 'manifest.json'), 'utf8'))
    assert.equal(manifest.manifest_version, '0.3')
    assert.equal(manifest.name, 'velopact-mcp')
    assert.equal(manifest.server.type, 'node')
    assert.equal(manifest.server.entry_point, 'index.mjs')
    assert.equal(manifest.tools.length, 5)
  })

  it('package.json version matches server.json, gemini-extension.json, and manifest.json', () => {
    const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'))
    const srv = JSON.parse(readFileSync(path.join(root, 'server.json'), 'utf8'))
    const ext = JSON.parse(readFileSync(path.join(root, 'gemini-extension.json'), 'utf8'))
    const manifest = JSON.parse(readFileSync(path.join(root, 'manifest.json'), 'utf8'))
    assert.equal(pkg.version, srv.version)
    assert.equal(pkg.version, ext.version)
    assert.equal(pkg.version, manifest.version)
  })
})
