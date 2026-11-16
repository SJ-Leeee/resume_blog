---
title: Panopticon
summary: 코드 3줄로 연동하는 로그·트레이스 기반 APM. 흩어진 로그, 트레이스, 메트릭을 Trace ID로 묶어 한 화면에서 본다.
repo: SJ-Leeee/Panopticon
platform: web
status: archived
team: FE 3명, BE 2명
role: 인프라 설계 · SDK 개발 · 테스트/부하 환경 구축
stack: [NestJS, FastAPI, Kafka (MSK), OpenSearch, AWS ECS]
started: 2025-10-27
ended: 2025-11-29
featured: true
cover: ../../assets/projects/panopticon.jpg
order: 1
links:
  - { label: 발표 영상, href: 'https://youtu.be/l281cGm2agY' }
  - { label: npm SDK, href: 'https://www.npmjs.com/package/@panopticon/nestjs-monitoring-sdk' }
  - { label: pip SDK, href: 'https://pypi.org/project/panopticon-monitoring/' }
---

## 문제

마이크로서비스 환경에서 장애가 나면 로그, 트레이스, 메트릭이 서로 다른 곳에 흩어져 있어 "어디서 문제가 생겼지?"에 답하기까지 오래 걸린다. FluentBit, OpenTelemetry 같은 기존 수집 도구는 인프라 설정이 복잡해 기존 시스템에 붙이기 어렵다.

## 만든 것

Datadog과 비슷한 통합 관측 플랫폼. SDK 3줄로 로그와 트레이스를 수집하고, Kafka → OpenSearch 파이프라인으로 실시간 처리한 뒤 Waterfall·Flame Graph 같은 뷰로 보여준다. SLO 기준을 넘으면 Slack, Discord, Email로 알린다.

## 내가 한 일

### 인프라: VPC 분리

데모 환경(SDK 테스트)과 수집·저장 환경이 같은 VPC에 있으면 테스트 트래픽이 실제 파이프라인에 섞이고, 데모 환경이 뚫리면 수집 서버까지 닿는다. 두 환경을 VPC로 나눠 트래픽 격리와 장애 전파 차단, 보안 경계를 분명히 했다.

Kafka와 OpenSearch는 Private Subnet에 두었고, Kafka UI·OpenSearch Dashboard 같은 운영 도구는 Bastion을 거치는 SSH 터널링으로 접근하게 했다.

### 수집 SDK: npm · pip 배포

고객 서버에 최소한의 코드 변경만으로 모니터링을 시작할 수 있도록 NestJS와 FastAPI용 SDK를 직접 만들었다.

- 이벤트마다 단건 HTTP로 보내던 것을 **100건 또는 5초 기준 배치 전송**으로 바꿈
- AsyncLocalStorage(NestJS) / ContextVar(Python)로 요청 흐름마다 Trace ID 자동 생성
- 전송이 실패해도 고객 서버 응답에 영향이 없도록 Non-blocking 설계

### 병목 개선: 1시간 43분 → 20초

100만 건을 보내면 대시보드에 보이기까지 최대 1시간 43분이 걸렸다. Kafka 모니터링으로 Consumer Lag을 확인했고, 원인은 OpenSearch 단건 색인이었다.

Bulk API(1,000건 / 1초 배치)와 Consumer 5대 스케일아웃으로 바꿔 **100만 건 기준 20초, 초당 50,000건** 처리를 달성했다.

> 1건이 끝까지 흐르는 E2E부터 만들고 → 모니터링을 붙이고 → 수집단 → Kafka/Consumer 순서로 병목을 하나씩 찾았다.
