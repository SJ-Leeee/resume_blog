# 개인 사이트

Astro 7 + MDX. 프로젝트 소개, 글(공부/기록), 이력서, 자동 활동 타임라인.

```bash
npm run dev                      # http://localhost:4321  (Astro 7은 백그라운드 실행 — 종료: npx astro dev stop)
npm run build
npm run publish:obsidian -- --dry   # Obsidian 세션/ 에서 publish: true 노트 가져오기 (미리보기)
```

## 어디를 고치나

| 무엇 | 파일 |
|---|---|
| 이름·한 줄 소개·요즘·연락처 | `src/data/site.ts` |
| 이력서 | `src/data/resume.yaml` |
| 프로젝트 소개 | `src/content/projects/<slug>.md` (`repo`, `demo`, `status`, `featured`) |
| 글 | `src/content/posts/<slug>.md` (`category: study|life`, `status: ongoing`, `draft`) |
| 타임라인에서 숨길 레포 | `src/data/site.ts` → `timeline.excludeRepos` |

## 자동화

- **활동 타임라인**: 빌드 때 글·프로젝트 날짜와 GitHub 공개 이벤트(최근 90일)를 합친다. `GITHUB_TOKEN`은 선택.
- **매일 재빌드**: `.github/workflows/rebuild.yml` — 레포 Secrets에 `DEPLOY_HOOK_URL` 등록.
- **OG 이미지**: `/og/...png`가 글·프로젝트마다 자동 생성.

## 남은 일

- [ ] 도메인 구매 후 `astro.config.mjs`의 `site` 교체
- [ ] `site.ts` 한 줄 소개, `resume.yaml` 실제 내용
- [ ] 프로젝트 소개 문서 TODO 채우기, 커버 이미지
- [ ] Vercel/Cloudflare Pages 연결, Deploy Hook 등록
- [ ] (선택) giscus 댓글 — `src/pages/posts/[...slug].astro` 주석 참고
