import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 글. category로 두 갈래를 나눈다.
 *  - study: 한 세션 단위의 공부 정리 (예: 로컬 LLM 개발기). 길어지면 제목에 [1/2]
 *  - life : 해커톤, 등산 같은 기억에 남는 활동
 */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      category: z.enum(['study', 'life']),
      summary: z.string().optional(),
      tags: z.array(z.string()).default([]),
      /** 아직 진행 중인 글이면 'ongoing' — 목록과 본문에 "진행 중" 배지 */
      status: z.enum(['ongoing', 'done']).default('done'),
      cover: image().optional(),
      draft: z.boolean().default(false),
    }),
});

/**
 * 프로젝트 소개 문서. 소스는 GitHub, 이곳은 "무엇을 왜 만들었나"를 설명하는 문서.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      /** "owner/name" — 빌드 때 최근 업데이트·언어를 GitHub에서 가져온다 */
      repo: z.string().optional(),
      demo: z.url().optional(),
      /** 어떻게 써볼 수 있는가: web은 바로 접속, 나머지는 스크린샷·설치 방법 */
      platform: z.enum(['web', 'macos', 'cli', 'library', 'system']).default('web'),
      team: z.string().optional(),
      role: z.string().optional(),
      /** 발표 영상, 패키지, 문서 등 추가 링크 */
      links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
      status: z.enum(['live', 'wip', 'archived']).default('wip'),
      stack: z.array(z.string()).default([]),
      started: z.coerce.date(),
      ended: z.coerce.date().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      cover: image().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { posts, projects };
