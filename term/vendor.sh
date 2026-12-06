#!/bin/sh
# Fetch Vercel Labs' tui (github.com/vercel-labs/tui) at a pinned commit into term/.tui.
# The npm release (0.2.1) doesn't compile with scriptc 0.5.0; the repo at this commit does, and it is
# what tui's own examples build from. Bump TUI_COMMIT to upgrade, then run `npm test` and `npm run build`.
set -eu
TUI_COMMIT=809573f2d12855a9dd46a796ab5dbc9410018287
cd "$(dirname "$0")"
if [ "$(git -C .tui rev-parse HEAD 2>/dev/null || true)" = "$TUI_COMMIT" ]; then exit 0; fi
rm -rf .tui
git init -q .tui
git -C .tui fetch -q --depth 1 https://github.com/vercel-labs/tui "$TUI_COMMIT"
git -C .tui checkout -q FETCH_HEAD
echo "tui at $TUI_COMMIT"
