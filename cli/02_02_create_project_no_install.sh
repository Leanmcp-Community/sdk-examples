#!/bin/bash
# 02_create_project.sh - Create a new MCP server project

PROJECT_NAME="my-test-mcp-server-no-install"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMP_DIR="$SCRIPT_DIR/temp_"

echo "=== Creating new LeanMCP project: $PROJECT_NAME ==="
mkdir -p "$TEMP_DIR"
cd "$TEMP_DIR"

# Create project (will prompt for dependencies and dev server)
leanmcp create "$PROJECT_NAME" --no-install

echo ""
echo "✅ Project created at: $TEMP_DIR/$PROJECT_NAME"
