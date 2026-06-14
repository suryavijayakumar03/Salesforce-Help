#!/usr/bin/env bash
# Quick-start script — works even when 'node' isn't on PATH
# Uses the Node.js bundled with Salesforce CLI

NODE=/usr/local/lib/sf/bin/node
PORTAL="$(cd "$(dirname "$0")" && pwd)"

if ! command -v node &>/dev/null && [ -f "$NODE" ]; then
  echo "Using Salesforce CLI's bundled Node.js"
  exec "$NODE" "$PORTAL/server.js"
else
  exec node "$PORTAL/server.js"
fi
