import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import chapters from '../src/data/chapters.json' with { type: 'json' };
import { chapterMatches, normalizeSearch, progressLabel } from '../src/lib/search.ts';

const hubDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const rootDir = resolve(hubDir, '..');

test('章节注册表包含23个不重复项目', () => {
  assert.equal(chapters.length, 23);
  assert.equal(new Set(chapters.map((item) => item.slug)).size, 23);
});

test('教材顺序正确，第一章测量与运动项目连续互补', () => {
  assert.equal(chapters[0].slug, 'length-time-lab');
  assert.equal(chapters[1].slug, 'motion-lab');
  assert.equal(chapters.at(-1).slug, 'energy-sustainability-lab');
  assert.notEqual(chapters[1].slug, chapters[8].slug);
});

test('每个注册项目都有构建入口', async () => {
  for (const chapter of chapters) {
    const html = await readFile(join(rootDir, chapter.slug, 'dist', 'index.html'), 'utf8');
    assert.match(html, /<div id="root"><\/div>/);
  }
});

test('搜索支持中文、知识点和空白', () => {
  const chapter = chapters.find((item) => item.slug === 'ohm-law-lab');
  assert.ok(chapterMatches(chapter, ' 欧姆定律 '));
  assert.ok(chapterMatches(chapter, '电流'));
  assert.ok(chapterMatches(chapter, '控制变量'));
  assert.equal(chapterMatches(chapter, '浮力'), false);
  assert.equal(normalizeSearch(' A B  C '), 'abc');
});

test('学习状态中文标签完整', () => {
  assert.equal(progressLabel(undefined), '未开始');
  assert.equal(progressLabel('learning'), '学习中');
  assert.equal(progressLabel('completed'), '已完成');
});

test('同步产物覆盖全部项目且资源路径为相对路径', async () => {
  const manifest = JSON.parse(await readFile(join(hubDir, 'public', 'labs', 'manifest.json'), 'utf8'));
  assert.equal(manifest.projectCount, 23);
  assert.deepEqual(manifest.labs.map((item) => item.slug).sort(), chapters.map((item) => item.slug).sort());
  for (const chapter of chapters) {
    const html = await readFile(join(hubDir, 'public', 'labs', chapter.slug, 'index.html'), 'utf8');
    assert.match(html, /src="\.\/assets\//);
    assert.doesNotMatch(html, /["'(]\/assets\//);
    assert.ok(manifest.labs.find((item) => item.slug === chapter.slug).fileCount > 1);
  }
});
