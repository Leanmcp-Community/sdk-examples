#!/bin/bash
# cleanup.sh - Clean up all test projects and temp files

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMP_DIR="$SCRIPT_DIR/temp_"

echo "=== Cleaning up LeanMCP CLI test files ==="
echo ""

# Remove all contents of temp_ folder
if [ -d "$TEMP_DIR" ]; then
    echo "Removing contents of: $TEMP_DIR"
    rm -rf "$TEMP_DIR"/*
else
    echo "temp_ folder does not exist or is empty."
fi

echo ""
echo "=== Removing symlink fix and uninstalling @leanmcp/cli globally ==="
CLI_PATH=$(npm root -g)/@leanmcp/cli/dist
rm -f "$CLI_PATH/index.js" 2>/dev/null  # Remove symlink if exists
npm uninstall -g @leanmcp/cli 2>/dev/null || echo "Not installed globally"

echo ""
echo "=== Clearing npm cache ==="
npm cache clean --force

echo ""
echo "=== Clearing npx cache ==="
rm -rf ~/.npm/_npx

echo ""
echo "=== Killing any running node processes on port 3001 ==="
lsof -ti:3001 | xargs kill -9 2>/dev/null || echo "No process running on port 3001"

echo ""
echo "✅ Cleanup complete!"
