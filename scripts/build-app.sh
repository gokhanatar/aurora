#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../app"
npm run build
if [ -d ios ] || [ -d android ]; then npx cap sync; else echo "first time: npx cap add ios && npx cap add android"; fi
echo "✓ build done → app/dist"
