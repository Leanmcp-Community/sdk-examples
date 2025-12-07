#!/bin/bash
# 10_custom_port.sh - Run dev server on a custom port

PROJECT_NAME="my-test-mcp-server"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMP_DIR="$SCRIPT_DIR/temp_"
CUSTOM_PORT=4000

echo "=== Starting dev server on custom port $CUSTOM_PORT ==="

if [ ! -d "$TEMP_DIR/$PROJECT_NAME" ]; then
    echo "❌ Error: Project $PROJECT_NAME not found. Run 02_create_project.sh first."
    exit 1
fi

cd "$TEMP_DIR/$PROJECT_NAME"

echo "Server will start on http://localhost:$CUSTOM_PORT"
echo "MCP endpoint: http://localhost:$CUSTOM_PORT/mcp"
echo "Press Ctrl+C to stop"
echo ""

PORT=$CUSTOM_PORT npm run dev
