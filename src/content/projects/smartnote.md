---
title: SmartNote
summary: 짧은 메모를 학습 노트로 다듬어 Obsidian과 Notion에 저장하는 AI 에이전트 CLI.
repo: SJ-Leeee/Smartnote
platform: cli
status: archived
team: 개인
stack: [Python, Claude API, LangGraph, Typer]
started: 2026-02-11
ended: 2026-03-14
featured: true
order: 4
---

## 왜

글을 쓰려고 하면 막힌다. 당연한 걸 적어야 하나, 아는 걸 굳이 정리해야 하나. 그 장벽을 낮추고 싶었다.

## 어떻게 동작하나

```
마크다운 메모
   ↓  enhance — Claude가 내용을 분석·보완하고 frontmatter 생성
   ↓  feedback — 미리보기 후 [A]ccept / [E]dit / [Q]uit (Edit이면 다시 enhance)
   ↓  save — Obsidian vault에 저장, Notion DB에 발행
```

LangGraph StateGraph로 흐름을 짜고, Claude API는 Tool Calling 방식으로 썼다.

## 써보기

```bash
git clone https://github.com/SJ-Leeee/Smartnote.git
cd Smartnote && poetry install
poetry run smartnote save note.md          # Obsidian + Notion
poetry run smartnote save note.md --skip-notion
```

`.env`에 `ANTHROPIC_API_KEY`, `OBSIDIAN_VAULT_PATH`, (선택) `NOTION_PRIVATE_KEY`, `NOTION_DATABASE_ID`가 필요하다.
