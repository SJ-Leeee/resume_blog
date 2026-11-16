---
title: cc-office
summary: 여러 터미널 탭에서 돌아가는 Claude Code 세션을 메뉴바의 픽셀 오피스로 보여주는 macOS 앱.
platform: macos
status: wip
team: 개인
stack: [Swift, Claude Code Hooks]
started: 2026-10-25
featured: true
cover: ../../assets/projects/cc-office.png
order: 3
---

> 지금 다듬는 중입니다. 쓸 만해지면 저장소를 공개할 예정입니다.

## 왜

Claude Code 세션을 여러 iTerm 탭에 띄워두면 어느 탭이 승인을 기다리는지, 어느 탭이 일하는 중인지 하나씩 열어봐야 안다.

## 무엇을

- **메뉴바 고양이**: 일하는 세션이 많을수록 빨리 달리고, 승인대기면 빨간 `!`
- **픽셀 오피스 창**: 세션 하나가 책상 하나. 타이핑 중, 승인대기 말풍선, 대기 중 `Zz`
- **승인대기 알림**: 누르면 그 탭으로 바로 이동
- **한 줄 요약**: 턴이 끝나면 haiku 모델로 "지금 하는 일"을 한 줄로

## 어떻게

Claude Code 훅이 세션 상태를 `~/.cc-office/sessions/`에 JSON으로 남기고, 앱은 그 파일을 읽어 그린다.

## 설치

```bash
bin/install-hooks --dry-run   # settings.json에 무엇이 추가되는지 확인
bin/install-hooks             # 훅 등록 (기존 훅 유지, 자동 백업)
bin/run-app                   # 빌드 후 실행
```
