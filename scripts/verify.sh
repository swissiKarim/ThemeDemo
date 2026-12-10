#!/usr/bin/env bash
set -euo pipefail

if [ "${AGENTFORGE_DEPS_INSTALLED:-}" != "1" ]; then
  npm install
fi

mkdir -p .agentsphere/reports
npm run "$1"
