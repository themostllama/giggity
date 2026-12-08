#!/bin/bash
# Pull the live page source, regenerate giggity-logic.ts from it, then run logic + UI tests.
set -e
cd "$(dirname "$0")"
SRC=/cursor/stores/store-2857a99c-3aac-4bab-b267-83e108813aaf/canvases/0e5e19b6-dec7-4add-83a9-e6a541abd74a/source.canvas.tsx
[ -f "$SRC" ] && cp "$SRC" app.canvas.tsx
node extract-logic.mjs
node --test test/logic.test.ts test/payout-time.test.ts test/ui.test.mjs
