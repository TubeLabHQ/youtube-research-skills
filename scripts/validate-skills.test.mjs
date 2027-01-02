import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// The validator resolves skills/ relative to its own location, so each case
// copies it into a temp tree with one demo skill and runs it there.
const validator = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'validate-skills.mjs'), 'utf8');

function run(skillText, args = []) {
  const root = mkdtempSync(join(tmpdir(), 'validate-skills-'));
  mkdirSync(join(root, 'scripts'));
  mkdirSync(join(root, 'skills', 'demo'), { recursive: true });
  writeFileSync(join(root, 'scripts', 'validate-skills.mjs'), validator);
  writeFileSync(join(root, 'skills', 'demo', 'SKILL.md'), skillText);
  return spawnSync(process.execPath, [join(root, 'scripts', 'validate-skills.mjs'), ...args], { encoding: 'utf8' });
}

const body = '\n# Demo\n\n## Output Format\n\n- Finding\n';
const plain = `---\nname: demo\ndescription: Use when testing. Requires the TubeLab MCP.\n---\n${body}`;

test('plain frontmatter passes', () => {
  const r = run(plain, ['demo']);
  assert.equal(r.status, 0, r.stderr);
});

test('CRLF line endings pass', () => {
  const r = run(plain.replaceAll('\n', '\r\n'), ['demo']);
  assert.equal(r.status, 0, r.stderr);
});

test('single-quoted values pass', () => {
  const text = `---\nname: 'demo'\ndescription: 'Use when testing. Requires the TubeLab MCP.'\n---\n${body}`;
  const r = run(text, ['demo']);
  assert.equal(r.status, 0, r.stderr);
});

test('block scalar with chomping indicator passes', () => {
  const text = `---\nname: demo\ndescription: >-\n  Use when testing.\n  Requires the TubeLab MCP.\n---\n${body}`;
  const r = run(text, ['demo']);
  assert.equal(r.status, 0, r.stderr);
});

test('a mistyped skill name fails instead of being skipped', () => {
  const r = run(plain, ['demo', 'demoo']);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /unknown skill "demoo"/);
});

test('a name that does not match the folder still fails', () => {
  const r = run(plain.replace('name: demo', 'name: other'), ['demo']);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /must equal folder/);
});
