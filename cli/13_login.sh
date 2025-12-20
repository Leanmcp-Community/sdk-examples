#!/bin/bash
# 13_login.sh - Authenticate with LeanMCP cloud

echo "=== LeanMCP Login ==="
echo "This will authenticate your CLI with LeanMCP cloud."
echo ""

# Login with API key (will prompt for key interactively)
leanmcp login

echo ""
echo "Done! Use 'leanmcp whoami' to verify your authentication."
