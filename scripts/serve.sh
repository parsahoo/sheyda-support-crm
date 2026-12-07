#!/usr/bin/env sh
# Serves the package root so the prototype can load ../locales/fa.json.
# Usage: sh scripts/serve.sh [port]   then open http://localhost:<port>/
PORT="${1:-8767}"
cd "$(dirname "$0")/.." || exit 1
echo "http://localhost:$PORT/"
if command -v python3 >/dev/null 2>&1; then
  exec python3 -m http.server "$PORT"
else
  exec npx --yes http-server -p "$PORT" -c-1 .
fi
