#!/bin/sh
# Put together one build of the terminal site for the term.odonckers.dev server (linux on ARM):
#
#   deploy/bundle.sh <out.tar.gz>
#
# Run it on linux-arm64 after the term build (term/build/app, term/node_modules without dev
# dependencies). It adds the Node runtime the SSH server runs on, so the server needs nothing installed.
# The server runs bin/ssh from it (github.com/odonckers/infra, services/aws/term/).
set -eu
out=$1
root=$(cd "$(dirname "$0")/.." && pwd -P)
stage=$(mktemp -d)
trap 'rm -r "$stage"' EXIT

mkdir -p "$stage/bin" "$stage/runtime" "$stage/term/build"
cp "$root/deploy/bin/ssh" "$stage/bin/"
cp "$root/term/server.mjs" "$root/term/package.json" "$stage/term/"
cp "$root/term/build/app" "$stage/term/build/"
cp -R "$root/term/node_modules" "$stage/term/"

# Node, the same version that built node-pty.
node_version=$(node -p process.version)
curl -fsSL "https://nodejs.org/dist/$node_version/node-$node_version-linux-arm64.tar.xz" | tar -xJ -C "$stage" --strip-components=2 "node-$node_version-linux-arm64/bin/node"
mv "$stage/node" "$stage/runtime/node"

tar -czf "$out" -C "$stage" .
echo "$out: $(du -h "$out" | cut -f1)"
