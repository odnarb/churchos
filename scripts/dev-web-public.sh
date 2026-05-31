#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
HOUSE_OPS_ROOT="${HOUSE_OPS_ROOT:-/home/brandon/house-ops}"
RUNNER_PATH="${HOUSE_OPS_ROOT}/scripts/public-dev-service.js"
WEB_PORT="${CHURCHOS_WEB_PORT:-4173}"
WEB_HOST="${CHURCHOS_WEB_HOST:-127.0.0.1}"
TUNNEL_PROTOCOL="${CHURCHOS_TUNNEL_PROTOCOL:-http}"
TUNNEL_ID="${CHURCHOS_TUNNEL_ID:-churchos-web-local}"
HEALTH_PATH="${CHURCHOS_PUBLIC_HEALTH_PATH:-/}"
METADATA_FILE="${CHURCHOS_PUBLIC_METADATA_FILE:-${ROOT_DIR}/.runtime/public/churchos-web.json}"

if [[ ! -f "${RUNNER_PATH}" ]]; then
  echo "Missing house-ops public service runner at ${RUNNER_PATH}"
  exit 1
fi

cd "${ROOT_DIR}"

exec node "${RUNNER_PATH}" \
  --name churchos-web-public \
  --cwd "${ROOT_DIR}" \
  --host "${WEB_HOST}" \
  --port "${WEB_PORT}" \
  --protocol "${TUNNEL_PROTOCOL}" \
  --tunnel-id "${TUNNEL_ID}" \
  --health-path "${HEALTH_PATH}" \
  --metadata-file "${METADATA_FILE}" \
  -- \
  npm --workspace @churchos/web run dev -- --host "${WEB_HOST}" --port "${WEB_PORT}" --strictPort
