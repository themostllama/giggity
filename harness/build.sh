#!/bin/bash
cd /workspace/dgp-car/harness
sed -i "s#\.\./t[0-9]*\.tsx#../$1#" entry2.tsx
npx esbuild entry2.tsx --bundle --outfile=bundle2.js --inject:./react-shim.js --alias:grok/canvas=./kit.tsx --define:process.env.NODE_ENV='"development"' --loader:.tsx=tsx 2>&1 | tail -2
