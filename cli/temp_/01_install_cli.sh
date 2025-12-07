#!/bin/bash
# 01_install_cli.sh - Install @leanmcp/cli globally

echo "=== Installing @leanmcp/cli globally ==="
npm install -g @leanmcp/cli

echo ""
echo "=== Verifying installation ==="
leanmcp --version

echo ""
echo "✅ Installation complete!"
