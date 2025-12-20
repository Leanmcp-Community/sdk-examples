#!/bin/bash
# 17_projects_get.sh - Get details of a specific project

echo "=== Get Project Details ==="

# Check if project ID is provided
if [ -z "$1" ]; then
    echo "Usage: ./17_projects_get.sh <project-id>"
    echo ""
    echo "To find your project ID, run: ./15_projects_list.sh"
    exit 1
fi

PROJECT_ID="$1"
echo "Fetching details for project: $PROJECT_ID"
echo ""

leanmcp projects get "$PROJECT_ID"
