#!/usr/bin/env bash
# Build แล้ว push โฟลเดอร์ dist ขึ้น branch gh-pages (ใช้ credential ของ repo นี้)
set -euo pipefail
cd "$(dirname "$0")/.."

npm run build
touch dist/.nojekyll

tmp_index="$(mktemp)"
trap 'rm -f "$tmp_index"' EXIT
rm -f "$tmp_index"

GIT_INDEX_FILE="$tmp_index" git --work-tree=dist add -A
tree="$(GIT_INDEX_FILE="$tmp_index" git write-tree)"
commit="$(git commit-tree "$tree" -m "Deploy $(git rev-parse --short HEAD) to GitHub Pages")"
git push -f origin "$commit:refs/heads/gh-pages"
