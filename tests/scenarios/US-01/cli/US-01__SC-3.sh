#!/usr/bin/env bash
# scenario-id: US-01/SC-3
set -euo pipefail

GITIGNORE_CONTENT=$(cat .gitignore)
echo "{\"stdout\": $(echo "$GITIGNORE_CONTENT" | python3 -c 'import json,sys; print(json.dumps(sys.stdin.read()))')}"
