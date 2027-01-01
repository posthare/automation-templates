// Checks that every n8n template is valid: known connections, no saved keys, the right API address.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

for (const file of readdirSync('n8n').filter((name) => name.endsWith('.json'))) {
  const text = readFileSync(`n8n/${file}`, 'utf8');
  const { nodes, connections, active } = JSON.parse(text);
  const names = new Set(nodes.map((node) => node.name));
  assert.equal(active, false, file);
  assert.equal(names.size, nodes.length, `${file}: node names must be unique`);
  assert.doesNotMatch(text, /pb_[A-Za-z0-9]{8,}/, `${file}: contains a key`);
  for (const [from, outputs] of Object.entries(connections)) {
    assert.ok(names.has(from), `${file}: ${from}`);
    for (const link of Object.values(outputs).flat(2)) assert.ok(names.has(link.node), `${file}: ${link.node}`);
  }
  for (const node of nodes) {
    for (const { id } of Object.values(node.credentials ?? {})) assert.equal(id, '', `${file}: ${node.name} has a saved credential`);
  }
  for (const node of nodes.filter((item) => /httpRequest(Tool)?$/.test(item.type))) {
    assert.match(node.parameters.url, /https:\/\/posthare\.com\/api\/v1\//, `${file}: ${node.name}`);
  }
  console.log('ok', file);
}
