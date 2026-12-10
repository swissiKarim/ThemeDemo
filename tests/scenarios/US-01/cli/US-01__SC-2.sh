#!/usr/bin/env bash
# scenario-id: US-01/SC-2

npm test > /tmp/sc2_out.txt 2>&1
EXIT_CODE=$?
echo "{\"exit_code\": $EXIT_CODE}"
