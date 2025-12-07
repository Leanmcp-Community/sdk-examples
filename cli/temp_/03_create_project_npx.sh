#!/bin/bash
# 03_create_project_npx.sh - Create project using npx (without global install)

PROJECT_NAME="my-npx-mcp-server"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "=== Creating LeanMCP project using npx ==="
cd "$SCRIPT_DIR"

# Create project using npx (no global install needed)
npx @leanmcp/cli create "$PROJECT_NAME"

echo ""
echo "✅ Project created at: $SCRIPT_DIR/$PROJECT_NAME"
