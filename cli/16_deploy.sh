#!/bin/bash
# 16_deploy.sh - Deploy an MCP server to LeanMCP cloud

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMP_DIR="$SCRIPT_DIR/temp_"
PROJECT_NAME="my-test-mcp-server-install"

echo "=== Deploying MCP Server to LeanMCP Cloud ==="
echo "Project: $TEMP_DIR/$PROJECT_NAME"
echo ""

# Check if project exists
if [ ! -d "$TEMP_DIR/$PROJECT_NAME" ]; then
    echo "Error: Project not found at $TEMP_DIR/$PROJECT_NAME"
    echo "Run ./02_01_create_project_install.sh first to create a project."
    exit 1
fi

# Deploy the project
cd "$TEMP_DIR/$PROJECT_NAME"
leanmcp deploy .

echo ""
echo "Deployment complete!"
