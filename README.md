# 개인 사이트

Astro 7 + MDX. 프로젝트 소개, 글(공부/기록), 이력서, 자동 활동 타임라인.

```bash
npm run dev                      # http://localhost:4321  (Astro 7은 백그라운드 실행 — 종료: npx astro dev stop)
npm run build
npm run publish:obsidian -- --dry   # Obsidian 세션/ 에서 publish: true 노트 가져오기 (미리보기)
```

## 수정 파이프라인

| 무엇 | 원본 (여기서만 고친다) | 반영 |
|---|---|---|
| 글 | Obsidian `세션/` 노트에 `publish: true` | `npm run publish:obsidian` → 커밋·푸시 |
| 프로젝트 소개 | `src/content/projects/<slug>.md` | 커밋·푸시 |
| 이력서·발자취·기술 | `src/data/resume.yaml` | 커밋·푸시 |
| 한 줄 소개·요즘 | `src/data/site.ts` | 커밋·푸시 |
| 활동 타임라인 | 자동 (글·프로젝트 날짜 + GitHub 공개 활동) | 매일 재빌드 |

- Obsidian에서 온 글(frontmatter `obsidian:`)은 레포에서 고치면 다음 실행 때 덮어써진다.
- `publish: false`로 바꾸거나 노트를 지우면 다음 실행 때 레포에서도 내려간다.
- 레포에서 직접 쓴 글(`obsidian:` 없음)은 스크립트가 건드리지 않는다.
- 화면 확인: `scripts/shot.sh /경로 out.png 1440 900`

## 프로젝트 문서 필드

`platform`(web·macos·cli·library·system), `status`(live·wip·archived), `demo`(웹이면 바로 써보기),
`repo`, `links`(발표 영상·패키지 등), `team`, `role`, `cover`(실제 화면 이미지 — `src/assets/projects/`), `featured`(홈 노출)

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
