# 개인 사이트 (이력서 · 프로젝트 · 글)

서버 개발자 이승준의 개인 사이트 소스입니다. 이력서, 프로젝트 소개, 공부·활동 기록, GitHub 활동 타임라인을 한 곳에 모읍니다.

[Astro](https://astro.build/) 정적 사이트라 서버나 데이터베이스가 없습니다. 내용은 모두 레포 안의 Markdown·YAML 파일이고, 빌드하면 HTML이 나옵니다.

## 페이지

| 주소 | 내용 | 원본 |
|---|---|---|
| `/` | 한 줄 소개, 대표 프로젝트, 최근 글, 활동 타임라인 | `src/data/site.ts` |
| `/resume` | 이력서 | `src/data/resume.yaml` |
| `/projects` | 프로젝트 소개 (무엇을, 왜, 어떻게) | `src/content/projects/*.md` |
| `/posts` | 공부(`study`)·활동(`life`) 기록 | `src/content/posts/*.md` |
| `/rss.xml` | 글 RSS | 자동 |
| `/og/…png` | 글·프로젝트별 공유 이미지 | 자동 |

## 실행

Node.js 22 이상이 필요합니다.

```bash
npm install
npm run dev      # http://localhost:4321  (백그라운드로 실행됨. 종료: npx astro dev stop)
npm run build    # dist/
```

## 내용 고치기

| 무엇 | 고칠 파일 |
|---|---|
| 이름·한 줄 소개·연락처·"요즘" | `src/data/site.ts` |
| 이력서·경력·기술·자격증 | `src/data/resume.yaml` |
| 프로젝트 소개 | `src/content/projects/<slug>.md` |
| 글 | `src/content/posts/<slug>.md` (또는 아래 Obsidian 연동) |

프로젝트 문서 앞부분(frontmatter) 필드:
`repo`(`owner/name`, 빌드 때 GitHub에서 최근 업데이트·언어를 가져옴), `demo`, `platform`(web·macos·cli·library·system),
`status`(live·wip·archived), `team`, `role`, `cover`(`src/assets/projects/`의 이미지), `featured`(홈 노출).
전체 형식은 `src/content.config.ts`에 있습니다.

## 자동화

- **활동 타임라인**: 빌드할 때 글·프로젝트 날짜와 GitHub 공개 이벤트(최근 90일)를 합칩니다.
  `GITHUB_TOKEN`은 선택입니다. 없으면 GitHub 공개 API(시간당 60회)로 동작합니다 (`.env.example`).
- **매일 다시 빌드**: `.github/workflows/rebuild.yml`이 매일 배포 훅을 호출해 타임라인을 갱신합니다.
  레포 Secrets에 `DEPLOY_HOOK_URL`(Vercel·Cloudflare Pages의 Deploy Hook)을 넣으면 동작합니다.
- **Obsidian에서 글 가져오기**: Obsidian 볼트의 `세션/` 폴더에서 `publish: true`인 노트를 글로 복사합니다.

  ```bash
  npm run publish:obsidian -- --dry   # 미리보기
  npm run publish:obsidian            # 실제 복사 (볼트 위치: OBSIDIAN_VAULT 환경변수, 기본 ~/Obsidian/Second Brain)
  ```

  Obsidian에서 온 글은 레포에서 고쳐도 다음 실행 때 덮어써집니다. `publish: false`로 바꾸거나 노트를 지우면 사이트에서도 내려갑니다.
- **화면 확인**: `scripts/shot.sh /경로 out.png 1440 900`

## 이 구조를 가져다 쓰려면

1. `src/data/site.ts`, `src/data/resume.yaml`, `src/content/` 아래 내용을 본인 것으로 바꿉니다.
2. `astro.config.mjs`의 `site`를 본인 도메인으로 바꿉니다.
3. Vercel이나 Cloudflare Pages에 레포를 연결합니다 (빌드 명령 `npm run build`, 출력 `dist`).

## 라이선스

코드(레이아웃, 컴포넌트, 스크립트)는 [MIT](LICENSE)입니다. 자유롭게 가져다 쓰세요.

이력서·프로젝트 소개·글·이미지 등 **사이트 내용은 MIT에 포함되지 않습니다.** 개인 기록이므로 그대로 옮겨 쓰지 말아 주세요.
