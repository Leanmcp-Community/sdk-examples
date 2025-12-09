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
├── mcp/                 # Services directory (auto-discovered)
│   └── example/
│       └── index.ts     # Example service
├── .env                 # Environment variables
└── package.json
```

## Adding New Services

Create a new service directory in `mcp/`:

```typescript
// mcp/myservice/index.ts
import { Tool, SchemaConstraint } from "@leanmcp/core";

// Define input schema
class MyToolInput {
  @SchemaConstraint({ 
    description: "Message to process",
    minLength: 1
  })
  message!: string;
}

export class MyService {
  @Tool({ 
    description: "My awesome tool",
    inputClass: MyToolInput
  })
  async myTool(input: MyToolInput) {
    return {
      content: [{
        type: "text",
        text: `You said: ${input.message}`
      }]
    };
  }
}
```

Services are automatically discovered and registered - no need to modify `main.ts`!

## Features

- **Zero-config auto-discovery** - Services automatically registered from `./mcp` directory
- **Type-safe decorators** - `@Tool`, `@Prompt`, `@Resource` with full TypeScript support
- **Schema validation** - Automatic input validation with `@SchemaConstraint`
- **HTTP transport** - Production-ready HTTP server with session management
- **Hot reload** - Development mode with automatic restart on file changes

## Testing with MCP Inspector

```bash
npx @modelcontextprotocol/inspector http://localhost:3001/mcp
```

## License

MIT
