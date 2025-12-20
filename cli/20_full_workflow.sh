#!/bin/bash
# 20_full_workflow.sh - Complete workflow: create, build, deploy, and list

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMP_DIR="$SCRIPT_DIR/temp_"
PROJECT_NAME="my-deploy-test-$(date +%s)"

echo "=========================================="
echo "  LeanMCP Full Workflow Demo"
echo "=========================================="
echo ""

# Step 1: Check authentication
echo "Step 1: Checking authentication..."
echo "---"
leanmcp whoami
if [ $? -ne 0 ]; then
    echo ""
    echo "Error: Not authenticated. Run ./13_login.sh first."
    exit 1
fi
echo ""

# Step 2: Create project
echo "Step 2: Creating project '$PROJECT_NAME'..."
echo "---"
mkdir -p "$TEMP_DIR"
cd "$TEMP_DIR"
leanmcp create "$PROJECT_NAME" --install
echo ""

# Step 3: Build project
echo "Step 3: Building project..."
echo "---"
cd "$TEMP_DIR/$PROJECT_NAME"
npm run build
echo ""

# Step 4: Deploy project
echo "Step 4: Deploying to LeanMCP cloud..."
echo "---"
leanmcp deploy .
echo ""

# Step 5: List projects
echo "Step 5: Listing all projects..."
echo "---"
leanmcp projects list
echo ""

echo "=========================================="
echo "  Workflow Complete!"
echo "=========================================="
echo ""
echo "Project created at: $TEMP_DIR/$PROJECT_NAME"
echo "Use 'leanmcp projects list' to see your deployed projects."
