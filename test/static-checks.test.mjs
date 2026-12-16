import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const html = read('index.html');
const readme = read('README.md');

test('embedded JavaScript parses successfully', () => {
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1])
    .filter((script) => script.trim());

  assert.ok(scripts.length > 0, 'index.html should contain an embedded script');
  for (const script of scripts) {
    assert.doesNotThrow(() => new vm.Script(script));
  }
});

test('page metadata describes the compliance-first purpose', () => {
  assert.match(html, /<html lang="zh-CN">/);
  assert.match(html, /<meta name="description" content="[^"]*真实顾客反馈[^"]*">/);
  assert.match(html, /<meta name="theme-color" content="#[0-9A-Fa-f]{6}">/);
});

test('compliance guardrails remain in the application', () => {
  assert.match(html, /function draftViolations\(text,w\)/);
  assert.match(html, /出现了未选择的/);
  assert.match(html, /情感与高星级不一致/);
  assert.match(html, /情感与低星级不一致/);
  assert.match(html, /bandOf\(stars\)/);
  assert.match(readme, /No automatic posting/);
  assert.match(readme, /No preset rating/);
  assert.match(readme, /Low ratings stay private/);
});

test('remote model endpoints require HTTPS', () => {
  assert.match(html, /function isAllowedLLMEndpoint\(value\)/);
  assert.match(html, /url\.protocol === "https:"/);
  assert.match(html, /url\.hostname === "localhost"/);
  assert.match(html, /远程接口必须使用 HTTPS/);
});

test('repository documentation and maintenance files exist', () => {
  for (const path of [
    'CONTRIBUTING.md',
    'SECURITY.md',
    'CODE_OF_CONDUCT.md',
    'CHANGELOG.md',
    '.github/workflows/ci.yml',
    '.github/pull_request_template.md',
  ]) {
    assert.ok(existsSync(new URL(path, root)), `${path} should exist`);
  }

  assert.match(read('LICENSE'), /MIT License/);
  assert.match(readme, /https:\/\/review-booster-5t9k6i3tj48\.qoder\.zone/);
  assert.match(readme, /npm test/);
});

test('stale generated and duplicate artifacts are not tracked in the worktree', () => {
  for (const path of ['README(2).md', 'dist/index.html', '.workbuddy/memory/2026-11-20.md']) {
    assert.equal(existsSync(new URL(path, root)), false, `${path} should be removed`);
  }
});
