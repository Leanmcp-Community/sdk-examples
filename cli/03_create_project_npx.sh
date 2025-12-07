#!/bin/bash
# 03_create_project_npx.sh - Create project using npx (without global install)

PROJECT_NAME="my-npx-mcp-server"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMP_DIR="$SCRIPT_DIR/temp_"

echo "=== Creating LeanMCP project using npx ==="
mkdir -p "$TEMP_DIR"
cd "$TEMP_DIR"

# Create project using npx (no global install needed)
npx @leanmcp/cli create "$PROJECT_NAME"

echo ""
echo "✅ Project created at: $TEMP_DIR/$PROJECT_NAME"
