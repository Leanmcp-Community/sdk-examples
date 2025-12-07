#!/bin/bash
# 08_test_call_tool.sh - Test calling a tool on the MCP server

echo "=== Calling 'calculate' tool on MCP server ==="
echo "Make sure the dev server is running (06_run_dev_server.sh)"
echo ""

curl http://localhost:3001/mcp \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "calculate",
      "arguments": {
        "a": 10,
        "b": 5,
        "operation": "add"
      }
    }
  }' | jq .

echo ""
echo "✅ Tool called!"
