#!/usr/bin/env node
// Obsidian `세션/` 폴더에서 frontmatter에 `publish: true`인 노트를 사이트 글로 복사한다.
//
//   npm run publish:obsidian            실제 복사
//   npm run publish:obsidian -- --dry   무엇이 바뀌는지만 출력
//
// 노트 frontmatter 예:
//   ---
//   title: 로컬 LLM 개발기 [1/2]
//   date: 2026-11-16
//   category: study          # study | life (기본 study)
//   status: ongoing          # 선택
//   slug: local-llm-1        # 선택. 없으면 파일명
//   summary: ...
//   publish: true
//   ---
//
// 변환: [[링크|별칭]] → 별칭, ![[그림.png]] → 첨부를 public/posts/<slug>/로 복사 후 마크다운 이미지
import { readFile, writeFile, readdir, mkdir, copyFile, access } from 'node:fs/promises';
import { join, basename, extname } from 'node:path';
import { homedir } from 'node:os';
import { parse, stringify } from 'yaml';

const VAULT = process.env.OBSIDIAN_VAULT ?? join(homedir(), 'Obsidian', 'Second Brain');
const SRC = join(VAULT, '세션');
const ASSET_DIRS = [join(VAULT, 'Assets'), SRC];
const OUT = new URL('../src/content/posts/', import.meta.url).pathname;
const PUBLIC = new URL('../public/posts/', import.meta.url).pathname;
const dry = process.argv.includes('--dry');

const exists = (p) => access(p).then(() => true, () => false);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.md')) out.push(p);
  }
  return out;
}

async function findAsset(name) {
  for (const d of ASSET_DIRS) {
    const hit = (await walkAll(d)).find((p) => basename(p) === name);
    if (hit) return hit;
  }
  return null;
}
const assetCache = new Map();
async function walkAll(dir) {
  if (!assetCache.has(dir)) {
    const list = async (d) => {
      const out = [];
      for (const e of await readdir(d, { withFileTypes: true }).catch(() => [])) {
        const p = join(d, e.name);
        out.push(...(e.isDirectory() ? await list(p) : [p]));
      }
      return out;
    };
    assetCache.set(dir, await list(dir));
  }
  return assetCache.get(dir);
}

const slugify = (s) =>
  s.normalize('NFC').trim().toLowerCase()
    .replace(/[\[\]()]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

if (!(await exists(SRC))) {
  console.error(`Obsidian 폴더가 없습니다: ${SRC}\nOBSIDIAN_VAULT 환경변수로 지정할 수 있습니다.`);
  process.exit(1);
}

let count = 0;
for (const file of await walk(SRC)) {
  const text = await readFile(file, 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) continue;
  const fm = parse(m[1]) ?? {};
  if (fm.publish !== true) continue;

  const slug = fm.slug ?? slugify(basename(file, '.md'));
  let body = m[2];
  const assets = [];

  // ![[image.png|300]] → ![](/posts/slug/image.png)
  body = body.replace(/!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, (_, name) => {
    assets.push(name.trim());
    return `![](/posts/${slug}/${encodeURIComponent(basename(name.trim()))})`;
  });
  // [[note|alias]] / [[note]] → 텍스트
  body = body.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, n, alias) => alias ?? n);

  const { publish, slug: _s, ...rest } = fm;
  const out = {
    title: rest.title ?? basename(file, '.md'),
    date: rest.date ?? new Date().toISOString().slice(0, 10),
    category: rest.category ?? 'study',
    ...rest,
  };
  delete out.tags_obsidian;
  const target = join(OUT, `${slug}.md`);
  const content = `---\n${stringify(out).trim()}\n---\n\n${body.trim()}\n`;

  const prev = (await exists(target)) ? await readFile(target, 'utf8') : null;
  const state = prev === null ? '새 글' : prev === content ? '변경 없음' : '갱신';
  console.log(`${state.padEnd(6)}  ${slug}  ←  ${file.replace(VAULT + '/', '')}`);
  if (state === '변경 없음') continue;
  count++;
  if (dry) continue;

  await mkdir(OUT, { recursive: true });
  await writeFile(target, content);
  for (const a of assets) {
    const src = await findAsset(basename(a));
    if (!src) { console.warn(`  ! 첨부를 찾지 못함: ${a}`); continue; }
    const dir = join(PUBLIC, slug);
    await mkdir(dir, { recursive: true });
    await copyFile(src, join(dir, basename(a)));
  }
}
console.log(dry ? `\n(dry) 변경 예정 ${count}건` : `\n완료: ${count}건`);
