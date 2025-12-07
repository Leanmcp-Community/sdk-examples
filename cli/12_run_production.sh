#!/bin/bash
# 12_run_production.sh - Run the production build

PROJECT_NAME="my-test-mcp-server"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMP_DIR="$SCRIPT_DIR/temp_"

echo "=== Running production build of $PROJECT_NAME ==="

if [ ! -d "$TEMP_DIR/$PROJECT_NAME" ]; then
    echo "❌ Error: Project $PROJECT_NAME not found. Run 02_create_project.sh first."
    exit 1
fi

cd "$TEMP_DIR/$PROJECT_NAME"

echo "Starting production server..."
echo "Press Ctrl+C to stop"
echo ""

npm run start
