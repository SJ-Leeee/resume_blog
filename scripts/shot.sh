#!/bin/sh
# 개발 서버 화면을 헤드리스 Chrome으로 찍는다.  scripts/shot.sh <경로> <출력.png> [너비] [높이] [light|dark]
URL="http://localhost:4321${1:-/}"; OUT=${2:-shot.png}; W=${3:-1440}; H=${4:-900}; MODE=${5:-light}
[ "$MODE" = dark ] && S=2 || S=1
PROFILE=$(mktemp -d)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --window-size="$W,$H" --blink-settings=preferredColorScheme=$S --virtual-time-budget=4000 \
  --user-data-dir="$PROFILE" --screenshot="$OUT" "$URL" 2>/dev/null | grep -v allocator
rm -rf "$PROFILE"
