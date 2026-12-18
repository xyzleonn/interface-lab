#!/usr/bin/env bash
set -uo pipefail

if [ ! -d node_modules ]; then
  npm ci
fi

failures=()

run_step() {
  local name="$1"
  shift
  if ! "$@"; then
    failures+=("$name")
  fi
}

run_step "lint" npm run lint
run_step "test" npm test
run_step "build" npm run build

if [ "${#failures[@]}" -gt 0 ]; then
  echo "Failed checks: ${failures[*]}" >&2
  exit 1
fi
