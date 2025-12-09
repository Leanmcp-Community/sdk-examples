# System Config Resource

MCP Server demonstrating **Resources** in LeanMCP — read-only data endpoints that AI agents can access.

## What Are Resources?

Resources expose data to AI agents. Unlike Tools (which perform actions), Resources are read-only and provide information like:
- Server status and health
- Configuration settings
- Feature flags
- API limits and quotas

## Available Resources

| Resource | Description |
|----------|-------------|
| `getServerStatus` | Server health, uptime, memory usage |
| `getAppConfig` | Application settings and version |
| `getFeatureFlags` | Feature flag states |
| `getApiLimits` | Rate limiting info |
| `getAvailableEndpoints` | List of all endpoints |

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Project Structure

```
system-config-resource/
├── main.ts              # Server entry point
├── mcp/
│   ├── config/
│   │   └── index.ts     # Resource examples (main)
│   └── example/
│       └── index.ts     # Default example
└── package.json
```

## Code Example

```typescript
// mcp/config/index.ts
import { Resource } from "@leanmcp/core";

export class SystemConfigService {
  
  @Resource({ 
    description: "Current server status",
    mimeType: "application/json"
  })
  getServerStatus() {
    return {
      status: "healthy",
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      timestamp: new Date().toISOString()
    };
  }

  @Resource({ 
    description: "Feature flags",
    mimeType: "application/json"
  })
  getFeatureFlags() {
    return {
      darkMode: true,
      betaFeatures: false,
      analytics: true
    };
  }
}
```

## Test with MCP Inspector

```bash
npx @modelcontextprotocol/inspector http://localhost:3001/mcp
```

Then:
1. Click **Resources** tab
2. See all available resources
3. Click a resource to view its data

## When to Use Resources vs Tools

| Use Resources | Use Tools |
|---------------|-----------|
| Read-only data | Actions with side effects |
| Configuration | Create, update, delete |
| Status/metrics | API calls that modify state |

## License

MIT
