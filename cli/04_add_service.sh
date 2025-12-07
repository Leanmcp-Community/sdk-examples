#!/bin/bash
# 04_add_service.sh - Add a new service to an existing project

PROJECT_NAME="my-test-mcp-server"
SERVICE_NAME="weather"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMP_DIR="$SCRIPT_DIR/temp_"

echo "=== Adding new service: $SERVICE_NAME ==="

if [ ! -d "$TEMP_DIR/$PROJECT_NAME" ]; then
    echo "❌ Error: Project $PROJECT_NAME not found. Run 02_create_project.sh first."
    exit 1
fi

cd "$TEMP_DIR/$PROJECT_NAME"

# Add a new service
leanmcp add "$SERVICE_NAME"

echo ""
echo "✅ Service '$SERVICE_NAME' added to $PROJECT_NAME"
echo "   File created: mcp/$SERVICE_NAME.ts"
