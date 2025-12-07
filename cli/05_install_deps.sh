#!/bin/bash
# 05_install_deps.sh - Install dependencies for a project

PROJECT_NAME="my-test-mcp-server"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMP_DIR="$SCRIPT_DIR/temp_"

echo "=== Installing dependencies for $PROJECT_NAME ==="

if [ ! -d "$TEMP_DIR/$PROJECT_NAME" ]; then
    echo "❌ Error: Project $PROJECT_NAME not found. Run 02_create_project.sh first."
    exit 1
fi

cd "$TEMP_DIR/$PROJECT_NAME"

npm install

echo ""
echo "✅ Dependencies installed!"
