#!/bin/bash
# cleanup.sh - Clean up all test projects and temp files

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMP_DIR="$SCRIPT_DIR/temp_"

echo "=== Cleaning up LeanMCP CLI test files ==="
echo ""

# List of projects to clean up
PROJECTS=(
    "my-test-mcp-server"
    "my-npx-mcp-server"
)

for project in "${PROJECTS[@]}"; do
    if [ -d "$TEMP_DIR/$project" ]; then
        echo "Removing: $TEMP_DIR/$project"
        rm -rf "$TEMP_DIR/$project"
    fi
done

echo ""
echo "✅ Cleanup complete!"
echo ""
echo "Note: The temp_ folder and scripts are preserved."
echo "To remove everything including scripts, run:"
echo "  rm -rf $TEMP_DIR"
