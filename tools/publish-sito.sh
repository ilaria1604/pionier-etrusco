#!/bin/sh
# Publish the REAL site (campingpionieretrusco.com, without www since rev 175, on Netlify). Rev 173.
# Builds dist/ for the real address and commits it to the "produzione" branch, then pushes it.
# Netlify publishes that branch as it is, with no build step. Each Netlify deploy costs credits
# (about 20 a month on the free plan), so this runs only when the owner asks to publish on the real site;
# the GitHub preview (tools/publish.sh) can be updated as often as needed.
# Usage: sh tools/publish-sito.sh
set -e
cd "$(dirname "$0")/.."
URL=https://campingpionieretrusco.com
NODE=$(command -v node || echo "$HOME/.local/node/bin/node")

"$NODE" tools/gen-en.mjs
"$NODE" tools/build.mjs "$URL"
cat > dist/netlify.toml <<'EOF'
# Netlify: the files are already built, publish them as they are
[build]
  publish = "."
EOF

GITDIR=$(git rev-parse --absolute-git-dir)
IDX="$GITDIR/produzione.index"
rm -f "$IDX"
(cd dist && GIT_INDEX_FILE="$IDX" git --git-dir="$GITDIR" --work-tree=. add -A .)
TREE=$(GIT_INDEX_FILE="$IDX" git write-tree)
rm -f "$IDX"

PARENT=$(git rev-parse -q --verify refs/heads/produzione || true)
if [ -n "$PARENT" ] && [ "$(git rev-parse "$PARENT^{tree}")" = "$TREE" ]; then
  echo "produzione già aggiornato, niente da pubblicare"
else
  COMMIT=$(git commit-tree "$TREE" ${PARENT:+-p "$PARENT"} -m "Sito vero da main@$(git rev-parse --short HEAD)")
  git update-ref refs/heads/produzione "$COMMIT"
fi
git push origin produzione
echo "Netlify pubblica tra un paio di minuti: $URL/"
