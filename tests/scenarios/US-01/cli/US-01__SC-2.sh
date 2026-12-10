#!/usr/bin/env bash
# scenario-id: US-01/SC-2
set -euo pipefail

npm test 2>&1
EXIT_CODE=$?
echo "{\"exit_code\": $EXIT_CODE}"
