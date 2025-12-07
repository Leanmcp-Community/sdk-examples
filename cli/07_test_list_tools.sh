#!/bin/bash
# 07_test_list_tools.sh - Test the MCP server by listing available tools

echo "=== Listing available tools from MCP server ==="
echo "Make sure the dev server is running (06_run_dev_server.sh)"
echo ""

curl http://localhost:3001/mcp \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/list"
  }' | jq .

echo ""
echo "✅ Tools listed!"
