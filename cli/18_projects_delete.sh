#!/bin/bash
# 18_projects_delete.sh - Delete a project from LeanMCP cloud

echo "=== Delete Project ==="

# Check if project ID is provided
if [ -z "$1" ]; then
    echo "Usage: ./18_projects_delete.sh <project-id>"
    echo ""
    echo "To find your project ID, run: ./15_projects_list.sh"
    exit 1
fi

PROJECT_ID="$1"
echo "Deleting project: $PROJECT_ID"
echo ""

leanmcp projects delete "$PROJECT_ID"
