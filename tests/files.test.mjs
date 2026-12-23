// Checks on the files the app loads. Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';

const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const html = read('index.html');
const malay = read('malay.js');
const WORDS = new Function(malay.slice(0, malay.indexOf('let malay=')) + ';return WORDS')();
const slots = s => [...new Set(s.match(/\{\w\}/g) || [])].sort().join();

test('every Malay line keeps the same slots as the English line', () => {
  for (const [en, ms] of WORDS) assert.equal(slots(ms), slots(en), en);
});

test('no English line is listed twice', () => {
  const seen = new Set();
  for (const [en] of WORDS) { assert.ok(!seen.has(en), en); seen.add(en); }
});

test('every fixed error message has a Malay line', () => {
  const known = new Set(WORDS.map(w => w[0]));
  const messages = [...html.matchAll(/new Error\('([^']+)'\)/g)].map(m => m[1]);
  assert.ok(messages.length > 3);
  for (const m of messages) assert.ok(known.has(m), m);
});

test('model.json has weights, offsets and a probe that fit together', () => {
  const m = JSON.parse(read('model.json'));
  const count = s => Buffer.from(s, 'base64').length / 4;
  assert.equal(count(m.weight), count(m.bias) * 768);
  assert.equal(m.probe.length, count(m.bias));
  assert.ok(m.t_low < m.t_match);
});

test('every sample photo exists', () => {
  for (const s of JSON.parse(read('samples.json')))
    for (const f of [...s.photos, s.found]) assert.ok(existsSync(new URL('../' + f, import.meta.url)), f);
});
