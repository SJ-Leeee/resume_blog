---
title: Panopticon
summary: 분산 시스템의 메트릭·트레이스·로그를 한 화면에서 연결해 보는 관측 플랫폼
repo: SJ-Leeee/Panopticon
status: archived
stack: [TypeScript]
started: 2025-10-27
ended: 2025-11-29
featured: true
order: 1
---

## 문제

마이크로서비스 환경에서 장애가 나면 로그, 트레이스, 메트릭이 서로 다른 곳에 흩어져 있어서 "어디서 문제가 생겼지?"에 답하기까지 오래 걸린다.

## 만든 것

Trace ID를 기준으로 세 데이터를 연결해 한 화면에서 보여주는 통합 관측 플랫폼.

- **실시간 서비스 모니터링**: 요청 수, 에러율, p50/p90/p95 레이턴시를 3초마다 갱신
- **엔드포인트 분석**: 느린 요청과 에러 요청으로 바로 이동
- **트레이스 4가지 뷰**: Waterfall, Flame Graph, Map, Span List
- **로그 그룹화**: 메시지 패턴으로 같은 유형의 에러를 묶어 반복 장애를 빠르게 파악
- **SLO 기반 알림**

## 결과

5주(기획 1주, 개발 4주) 팀 프로젝트로 최종 발표까지 마쳤다. [발표 영상](https://youtu.be/l281cGm2agY)

<!-- TODO: 내가 맡은 부분, 어려웠던 결정, 배운 것 -->
