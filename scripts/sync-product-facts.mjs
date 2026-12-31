// Render public documentation using only files in this repository.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8')
const json = value => JSON.stringify(value, null, 2) + '\n'
const check = process.argv.includes('--check')
const facts = JSON.parse(read('product-manifest.json'))
const { connection, tools, whitepaper } = facts
const plans = facts.plans.filter(plan => plan.availability !== 'on request')
const { endpoint, guide } = connection
const serverName = 'studiomeyer-rag'
const iconUrl = 'https://raw.githubusercontent.com/studiomeyer-io/studiomeyer-rag/main/assets/icon-512.png'

assert.equal(facts.schemaVersion, 1)
assert.equal(facts.registryName, 'io.studiomeyer/rag')
assert.match(facts.serverVersion, /^\d+\.\d+\.\d+$/)
assert.equal(endpoint, 'https://rag.studiomeyer.io/mcp')
assert.equal(connection.transport, 'streamable-http')
assert.equal(facts.currency, 'EUR')
assert.equal(facts.billingInterval, 'month')
assert.deepEqual(plans.map(p => p.name), ['Free', 'Pro', 'Max'])
assert.deepEqual(facts.plans.filter(p => !plans.includes(p)).map(p => p.name), ['Team', 'Custom'])
assert.equal(plans[0].monthlyEur, 0)
assert.deepEqual(facts.additionalRequirements, { 'uploads:write': ['documents:write'] })
assert.deepEqual(Object.keys(tools), ['documents:read', 'documents:write', 'uploads:write'])
const names = Object.values(tools).flat()
assert.equal(names.length, new Set(names).size)
assert.ok(names.every(name => /^[a-z][a-z_]+$/.test(name)))
assert.ok(tools['documents:write'].includes('request_ocr'))
assert.deepEqual(plans.map(plan => plan.pdfOcr), [false, true, true])
assert.match(whitepaper.edition, /^\d+\.\d+(?:\.\d+)?$/)
const paperPath = 'whitepaper/whitepaper-' + whitepaper.edition + '-de.md'
const paper = read(paperPath)
assert.ok(paper.includes('Whitepaper ' + whitepaper.edition + ' ·'))
assert.equal(createHash('sha256').update(paper).digest('hex'), whitepaper.markdownSha256)

const format = value => value.toLocaleString('en-US')
const code = value => '`' + value + '`'
const priceTable = [
  '| Plan | Active documents | Included |',
  '| --- | ---: | --- |',
  ...plans.map(plan => {
    const features = ['Full-text search and citations']
    if (plan.pdfOcr) features.push('PDF text recognition')
    if (plan.optionalSemanticSearch) features.push('optional semantic search')
    if (plan.aiCallsPerMonth) features.push(format(plan.aiCallsPerMonth) + ' AI calls per month')
    if (plan.sharedArchive) features.push('shared archive with roles for up to ' + plan.additionalPeople + ' more people')
    return '| ' + [plan.name, format(plan.activeDocuments), features.join(', ')].join(' | ') + ' |'
  })
].join('\n')

const toolTable = [
  '| Permission | Tools |',
  '| --- | --- |',
  ...Object.entries(tools).map(([scope, toolsForScope]) => {
    const permissions = [scope, ...(facts.additionalRequirements[scope] ?? [])]
    return '| ' + permissions.map(code).join(' + ') + ' | ' + toolsForScope.map(code).join(', ') + ' |'
  })
].join('\n')

const values = {
  endpoint, guide, priceTable, toolTable, paperPath,
  website: facts.website,
  toolCount: names.length,
  readCount: tools['documents:read'].length,
  freeCount: names.filter(name => name !== 'request_ocr').length,
  freeLimit: plans[0].activeDocuments,
  paperEdition: whitepaper.edition
}
const readme = read('templates/README.md.in').replace(/\{\{(\w+)\}\}/g, (_, key) => {
  assert.ok(Object.hasOwn(values, key), 'Unknown documentation field ' + key)
  return String(values[key])
})
assert.ok(!readme.includes('{{'))

const outputs = new Map([
  ['README.md', readme],
  ['server.json', json({
    $schema: 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json',
    name: facts.registryName,
    title: facts.name,
    description: facts.description,
    version: facts.serverVersion,
    repository: { url: facts.repository, source: 'github' },
    websiteUrl: facts.website,
    remotes: [{ type: connection.transport, url: endpoint }],
    icons: [{ src: iconUrl, mimeType: 'image/png', sizes: ['512x512'] }]
  })],
  ['examples/cursor.json', json({ mcpServers: { [serverName]: { url: endpoint } } })],
  ['examples/vscode.json', json({ servers: { [serverName]: { type: 'http', url: endpoint } } })]
])

for (const [path, content] of outputs) {
  if (check) assert.equal(read(path) === content, true, 'Out of date: ' + path)
  else writeFileSync(new URL(path, root), content)
}
console.log(facts.name, facts.serverVersion, '·', names.length, 'tools · whitepaper', whitepaper.edition)
