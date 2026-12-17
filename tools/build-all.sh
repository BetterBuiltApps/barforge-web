#!/usr/bin/env bash
# Builds the site and the guides into site/dist, as deploy.yml publishes them.
set -euo pipefail
cd "$(dirname "$0")/.."
(cd site && npm ci && npm run build)
(cd help && npm ci && npm run build)
mkdir -p site/dist/help
cp -R help/dist/. site/dist/help/
