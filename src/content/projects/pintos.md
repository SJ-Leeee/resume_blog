---
title: PintOS
summary: KAIST 교육용 운영체제 위에 스레드 스케줄링, 시스템 콜, 가상 메모리를 직접 구현했다.
repo: SJ-Leeee/pintos3_vm
platform: system
status: archived
team: 개인 (크래프톤 정글)
stack: [C, x86-64]
started: 2025-09-01
ended: 2025-10-16
order: 10
links:
  - { label: Project 1 Threads, href: 'https://github.com/SJ-Leeee/pintos1_threads' }
  - { label: Project 2 User Program, href: 'https://github.com/SJ-Leeee/pintos2_userprogram' }
  - { label: Project 3 Virtual Memory, href: 'https://github.com/SJ-Leeee/pintos3_vm' }
---

## 구현한 것

- **Threads**: 우선순위 스케줄링, 우선순위 역전을 막는 Priority Donation
- **User Program**: 시스템 콜 핸들러, 유저/커널 모드 분리, 유저 포인터 검증
- **Virtual Memory**: 페이지 폴트 처리, Lazy Loading

<!-- TODO: 가장 오래 붙잡았던 버그, 배운 것 -->
