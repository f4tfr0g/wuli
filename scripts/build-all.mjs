import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const hubDir = resolve(scriptDir, '..');
const rootDir = resolve(hubDir, '..');
const registry = JSON.parse(await readFile(join(hubDir, 'src', 'data', 'chapters.json'), 'utf8'));
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';

for (const [index, chapter] of registry.entries()) {
  console.log(`\n[${index + 1}/${registry.length}] 正在构建 ${chapter.slug} …`);
  const result = spawnSync(npm, ['run', 'build'], {
    cwd: join(rootDir, chapter.slug),
    stdio: 'inherit',
    shell: false,
  });
  if (result.error || result.status !== 0) {
    console.error(`构建失败：${chapter.slug}`);
    process.exit(result.status ?? 1);
  }
}

console.log('\n全部章节构建完成，正在汇总到统一门户 …');
const sync = spawnSync(process.execPath, [join(scriptDir, 'sync-labs.mjs')], {
  cwd: hubDir,
  stdio: 'inherit',
  shell: false,
});
if (sync.error || sync.status !== 0) process.exit(sync.status ?? 1);
const portalBuild = spawnSync(npm, ['run', 'build'], {
  cwd: hubDir,
  stdio: 'inherit',
  shell: false,
});
process.exit(portalBuild.status ?? 0);
