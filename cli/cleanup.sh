#!/bin/bash
# cleanup.sh - Clean up all test projects and temp files

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMP_DIR="$SCRIPT_DIR/temp_"

echo "=== Cleaning up LeanMCP CLI test files ==="
echo ""

# Remove all contents of temp_ folder
if [ -d "$TEMP_DIR" ]; then
    echo "Removing contents of: $TEMP_DIR"
    rm -rf "$TEMP_DIR"/*
    echo ""
    echo "✅ Cleanup complete!"
else
    echo "Nothing to clean up. temp_ folder does not exist."
fi
