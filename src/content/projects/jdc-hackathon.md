---
title: 정글 마켓 — JDC 1회 해커톤
summary: 크래프톤 정글 구성원을 위한 2D 메타버스 중고거래·심부름 서비스. 캠퍼스 맵 위에서 경매, 채팅, 심부름을 실시간으로.
repo: Gwanhun-Kim/Jackathon2026_Group5
platform: web
status: archived
team: FE 2명, BE 2명
role: 소켓·API 서버 개발 · 팀 리드 · 발표
stack: [NestJS, PostgreSQL, WebSocket, Phaser 3]
started: 2026-01-01
ended: 2026-01-02
featured: true
order: 2
---

<!-- TODO: 해커톤 정확한 날짜, 발표 영상 링크(links에 추가) -->

## 무엇을

Phaser 3로 그린 캠퍼스 맵 위를 캐릭터로 돌아다니며 경매에 입찰하고, 채팅하고, 심부름을 요청하는 서비스. 24시간 안에 기획부터 발표까지 끝냈다.

## 내가 한 일

- JWT 인증/인가 (REST와 WebSocket Guard 분리)
- 경매·심부름·채팅 REST API 설계와 구현
- `/map`, `/chat` Namespace 분리와 Map Gateway 기반 실시간 이벤트 처리
- 팀 리드와 발표

### 실시간 상태를 나누기

맵, 경매, 채팅, 심부름처럼 실시간 영역이 여러 개라 소켓 하나로 처리하면 상태와 타이밍 관리가 꼬인다.

`/chat`, `/map` Namespace로 나눴다. Map Gateway는 인메모리 `Map<socketId, UserPosition>`으로 유저 위치를 관리하면서 맵 단위 이벤트 허브 역할을 한다. 경매·심부름 같은 비즈니스 이벤트는 서비스 레이어에서 MapGateway를 주입받아 `map_${mapId}` Room으로 바로 보낸다. disconnect 훅에서 자동 퇴장 처리해 유저 상태가 어긋나지 않게 했다.

### 팀이 쓰기 쉬운 API 문서

컨트롤러에 `@ApiOperation`, `@ApiResponse`가 쌓이면 비즈니스 로직이 안 보인다. `applyDecorators()`로 엔드포인트별 Swagger 명세를 커스텀 데코레이터로 분리해 컨트롤러는 `@ApiCreateRequest()` 한 줄로 정리했다. 기능 명세를 먼저 정리하고 Swagger 입출력을 고정해서 프론트와 구두로 확인하는 일을 줄였다.
