set -e
cd /home/claude/src/tool; OUT=/home/claude/muscle-anatomy-explorer/simulator; mkdir -p $OUT/data $OUT/img
NODE_PATH=./node_modules npx esbuild ../app/app.js --bundle --minify --format=iife --target=es2020 --outfile=$OUT/app.js --log-level=warning
cp ../app/index.html ../app/style.css ../app/manifest.webmanifest $OUT/; mkdir -p $OUT/icons; cp ../app/icons/* $OUT/icons/; cp out/anatomy.bin out/anatomy.json $OUT/data/
ls -la $OUT
