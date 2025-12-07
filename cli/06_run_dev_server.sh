#!/bin/bash
# 06_run_dev_server.sh - Start the development server with hot reload

PROJECT_NAME="my-test-mcp-server"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMP_DIR="$SCRIPT_DIR/temp_"

echo "=== Starting dev server for $PROJECT_NAME ==="

if [ ! -d "$TEMP_DIR/$PROJECT_NAME" ]; then
    echo "❌ Error: Project $PROJECT_NAME not found. Run 02_create_project.sh first."
    exit 1
fi

cd "$TEMP_DIR/$PROJECT_NAME"

echo "Server will start on http://localhost:3001"
echo "MCP endpoint: http://localhost:3001/mcp"
echo "Press Ctrl+C to stop"
echo ""

npm run dev
