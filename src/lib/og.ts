import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const fontPath = (w: string) => require.resolve(`pretendard/dist/public/static/Pretendard-${w}.otf`);
let fonts: Promise<{ name: string; data: Buffer; weight: 400 | 700 }[]> | null = null;
const loadFonts = () =>
  (fonts ??= Promise.all([
    readFile(fontPath('Regular')).then((data) => ({ name: 'Pretendard', data, weight: 400 as const })),
    readFile(fontPath('Bold')).then((data) => ({ name: 'Pretendard', data, weight: 700 as const })),
  ]));

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({
  type, props: { style, children },
});

/** 1200x630 공유 카드 */
export async function renderOg({ title, eyebrow, footer }: { title: string; eyebrow: string; footer: string }) {
  const tree = h('div', {
    width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    padding: '72px 80px', background: '#fbfbf9', color: '#1b1b19', fontFamily: 'Pretendard',
  }, [
    h('div', { fontSize: 30, color: '#2d6a4f', fontWeight: 700 }, eyebrow),
    h('div', { fontSize: title.length > 28 ? 60 : 72, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.25, display: 'flex' }, title),
    h('div', { display: 'flex', justifyContent: 'space-between', fontSize: 28, color: '#6c6b66' }, [
      h('span', {}, footer),
      h('div', { width: 56, height: 8, background: '#2d6a4f', borderRadius: 4 }),
    ]),
  ]);
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts: await loadFonts() });
  return new Resvg(svg).render().asPng();
}
