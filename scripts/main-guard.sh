#!/usr/bin/env bash
# Sets the "Main Guard" commit status on every open PR into main (AGENTS.md §5.1).
# Red main blocks merging, except for PRs labelled `fixes-main`.
#
# Every run covers all open PRs, so a run dropped by the workflow's concurrency group loses nothing.
# Needs gh with `actions: read`, `pull-requests: read`, `statuses: write`. DRY_RUN=1 only prints.
set -euo pipefail

repo=${GITHUB_REPOSITORY:?}

# Latest finished pipeline run on main. Cancelled and skipped runs say nothing about main.
# An API error stops the script here: no status is posted, so a new commit stays blocked.
latest=$(gh api "repos/$repo/actions/workflows/pipe.yml/runs?branch=main&event=push&status=completed&per_page=20" \
  --jq '[.workflow_runs[] | select(.conclusion != "cancelled" and .conclusion != "skipped")][0]
        | if . == null then "" else "\(.conclusion) \(.html_url)" end')
conclusion=${latest%% *}
url=${latest#* }

prs=$(gh api --paginate "repos/$repo/pulls?state=open&base=main&per_page=100" \
  --jq '.[] | "\(.number) \(.head.sha) \(any(.labels[]; .name == "fixes-main"))"')

failed=0
while read -r number sha fixes_main; do
  [ -n "$number" ] || continue
  if [ "$conclusion" = success ]; then
    state=success description="main is green"
  elif [ "$fixes_main" = true ]; then
    state=success description="main is red; allowed by the fixes-main label"
  elif [ -z "$conclusion" ]; then
    state=failure description="No finished pipeline run found on main"
  else
    state=failure description="main is red ($conclusion). Fix main first, or label the fix fixes-main"
  fi
  echo "#$number ${sha:0:7}: $state ($description)"
  [ "${DRY_RUN:-}" = 1 ] && continue
  gh api "repos/$repo/statuses/$sha" -f state="$state" -f context="Main Guard" \
    -f description="$description" -f target_url="$url" >/dev/null || failed=1
done <<<"$prs"
exit "$failed"
