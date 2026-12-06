#!/bin/sh
# Put together one build of the odonckers.dev server, for linux on ARM (the t4g server):
#
#   deploy/bundle.sh <out.tar.gz>
#
# Run it on linux-arm64 after `npm run build` (dist/) and the term build (term/build/app). It adds
# the Node runtime it runs on and a pinned Caddy, so the server needs nothing installed.
set -eu
CADDY_VERSION=2.11.2
out=$1
root=$(cd "$(dirname "$0")/.." && pwd -P)
stage=$(mktemp -d)
trap 'rm -r "$stage"' EXIT

mkdir -p "$stage/bin" "$stage/runtime" "$stage/term/build"
cp "$root/deploy/bin/web" "$root/deploy/bin/ssh" "$stage/bin/"
cp "$root/deploy/Caddyfile" "$stage/"
cp -R "$root/dist" "$stage/web"
cp "$root/term/server.mjs" "$root/term/package.json" "$stage/term/"
cp "$root/term/build/app" "$stage/term/build/"
cp -R "$root/term/node_modules" "$stage/term/"

# Node, the same version that built node-pty.
node_version=$(node -p process.version)
curl -fsSL "https://nodejs.org/dist/$node_version/node-$node_version-linux-arm64.tar.xz" | tar -xJ -C "$stage" --strip-components=2 "node-$node_version-linux-arm64/bin/node"
mv "$stage/node" "$stage/runtime/node"

# Caddy, checked against its release checksums.
caddy="caddy_${CADDY_VERSION}_linux_arm64.tar.gz"
curl -fsSL -o "$stage/$caddy" "https://github.com/caddyserver/caddy/releases/download/v$CADDY_VERSION/$caddy"
curl -fsSL "https://github.com/caddyserver/caddy/releases/download/v$CADDY_VERSION/caddy_${CADDY_VERSION}_checksums.txt" | grep " $caddy\$" > "$stage/caddy.sum"
(cd "$stage" && sha512sum -c caddy.sum)
tar -xzf "$stage/$caddy" -C "$stage/runtime" caddy
rm "$stage/$caddy" "$stage/caddy.sum"
SITE_ROOT="$stage/web" "$stage/runtime/caddy" validate --config "$stage/Caddyfile" --adapter caddyfile

tar -czf "$out" -C "$stage" .
echo "$out: $(du -h "$out" | cut -f1)"
