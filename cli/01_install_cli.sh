#!/bin/bash
# 01_install_cli.sh - Install @leanmcp/cli globally

echo "=== Installing @leanmcp/cli globally ==="
npm install -g @leanmcp/cli

# Fix packaging bug: dist/index.js is missing, only index.mjs exists
echo ""
echo "=== Applying fix for packaging bug ==="
CLI_PATH=$(npm root -g)/@leanmcp/cli/dist
if [ -f "$CLI_PATH/index.mjs" ] && [ ! -f "$CLI_PATH/index.js" ]; then
    ln -s index.mjs "$CLI_PATH/index.js"
    echo "Created symlink: index.js -> index.mjs"
fi

echo ""
echo "=== Verifying installation ==="
leanmcp --version

echo ""
echo "✅ Installation complete!"
