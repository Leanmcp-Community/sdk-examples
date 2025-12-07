#!/bin/bash
# 02_create_project.sh - Create a new MCP server project

PROJECT_NAME="my-test-mcp-server"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "=== Creating new LeanMCP project: $PROJECT_NAME ==="
cd "$SCRIPT_DIR"

# Create project (will prompt for dependencies and dev server)
leanmcp create "$PROJECT_NAME"

echo ""
echo "✅ Project created at: $SCRIPT_DIR/$PROJECT_NAME"
