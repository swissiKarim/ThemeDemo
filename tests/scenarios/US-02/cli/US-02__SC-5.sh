#!/usr/bin/env bash
# scenario-id: US-02/SC-5
set -euo pipefail

cd "$(dirname "$0")/../../.."

if [ "${AGENTFORGE_DEPS_INSTALLED:-}" != "1" ]; then
  npm install >&2
fi

npm run build >&2
EXIT_CODE=$?

echo "{\"exit_code\": ${EXIT_CODE}}"
