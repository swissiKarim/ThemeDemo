#!/usr/bin/env bash
set -euo pipefail

if [ "${AGENTFORGE_DEPS_INSTALLED:-}" != "1" ]; then
  npm install
fi

exec node_modules/.bin/vite --port 5173 --host 0.0.0.0
