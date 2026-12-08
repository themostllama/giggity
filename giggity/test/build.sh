#!/bin/bash
# Bundles the canvas source with the stub kit for the UI tests.
cd "$(dirname "$0")"; mkdir -p /tmp/giggity-test
H=/workspace/dgp-car/harness
NODE_PATH=$H/node_modules $H/node_modules/.bin/esbuild entry.tsx --bundle --outfile=/tmp/giggity-test/bundle.js --inject:$H/react-shim.js --alias:grok/canvas=./kit-stub.tsx --define:process.env.NODE_ENV='"development"' --loader:.tsx=tsx --log-level=warning
