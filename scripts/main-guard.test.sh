#!/usr/bin/env bash
# Tests for scripts/main-guard.sh, using a stub `gh`. Run: bash scripts/main-guard.test.sh
set -euo pipefail

here=$(cd "$(dirname "$0")" && pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir "$tmp/bin"

# Stub: applies the script's own --jq filter to canned JSON and records posted statuses.
cat >"$tmp/bin/gh" <<'STUB'
#!/usr/bin/env bash
filter='.'
args=("$@")
for ((i = 0; i < ${#args[@]}; i++)); do
  [ "${args[$i]}" = "--jq" ] && filter=${args[$((i + 1))]}
done
case "$*" in
  *"/statuses/"*) echo "$*" >>"$STUB_DIR/posted" ;;
  *"/runs?"*) [ -f "$STUB_DIR/api-down" ] && exit 1; jq -r "$filter" "$STUB_DIR/runs.json" ;;
  *"/pulls?"*) jq -r "$filter" "$STUB_DIR/pulls.json" ;;
  *) echo "unexpected gh call: $*" >&2; exit 1 ;;
esac
STUB
chmod +x "$tmp/bin/gh"

cat >"$tmp/pulls.json" <<'JSON'
[{"number":1,"head":{"sha":"aaa"},"labels":[]},
 {"number":2,"head":{"sha":"bbb"},"labels":[{"name":"bug"},{"name":"fixes-main"}]}]
JSON

failures=0
run_guard() { # <conclusion...> newest first
  rm -f "$tmp/posted"
  printf '%s\n' "$@" | jq -R 'select(. != "") | {conclusion: ., html_url: "https://example.test/run"}' |
    jq -s '{workflow_runs: .}' >"$tmp/runs.json"
  STUB_DIR=$tmp GITHUB_REPOSITORY=o/r PATH="$tmp/bin:$PATH" bash "$here/main-guard.sh" >/dev/null 2>&1
}
expect() { # <description> <sha> <state>
  if grep -q "statuses/$2 .*state=$3" "$tmp/posted" 2>/dev/null; then
    echo "ok   $1"
  else
    echo "FAIL $1"
    failures=$((failures + 1))
  fi
}

run_guard success || true
expect "green main: PR may merge" aaa success
run_guard failure success || true
expect "red main: PR is blocked" aaa failure
expect "red main: a PR labelled fixes-main may merge" bbb success
run_guard timed_out || true
expect "timed-out main counts as red" aaa failure
run_guard cancelled failure || true
expect "a cancelled run is ignored: the red run before it decides" aaa failure
run_guard cancelled success || true
expect "a cancelled run is ignored: the green run before it decides" aaa success
run_guard "" || true
expect "no finished main run: PR is blocked" aaa failure

touch "$tmp/api-down"
if run_guard success || [ -f "$tmp/posted" ]; then
  echo "FAIL API error: must exit non-zero and post nothing"
  failures=$((failures + 1))
else
  echo "ok   API error: exits non-zero and posts nothing"
fi

# The workflow must start on its own for every PR push. GitHub blocks pull_request_target by
# default in public repos (since 2026-12-02): such runs fail at startup and post no status.
workflow=$here/../.github/workflows/main-guard.yml
if grep -qE '^ *pull_request_target:' "$workflow" || ! grep -qE '^ *types: .*requested' "$workflow" ||
  grep -qE '^ *branches:' "$workflow"; then
  echo "FAIL workflow: must run when any branch's pipeline starts, without pull_request_target"
  failures=$((failures + 1))
else
  echo "ok   workflow: runs when any branch's pipeline starts"
fi

[ "$failures" -eq 0 ]
