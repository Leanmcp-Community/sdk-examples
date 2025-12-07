#!/bin/bash
# 09_health_check.sh - Check server health

echo "=== Checking MCP server health ==="
echo "Make sure the dev server is running (06_run_dev_server.sh)"
echo ""

curl http://localhost:3001/health

echo ""
echo ""
echo "✅ Health check complete!"
