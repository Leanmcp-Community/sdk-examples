# OAuth Basic Authentication Example

MCP Server demonstrating **authentication** with `@leanmcp/auth` package.

## What This Example Shows

- **Public tools** - No authentication required
- **Protected tools** - Require valid JWT token
- **authUser injection** - Access user info in protected methods
- **Class-level protection** - Protect entire service classes

## Supported Auth Providers

| Provider | Setup Complexity | Best For |
|----------|------------------|----------|
| **Clerk** | Low | Quick start, modern apps |
| **AWS Cognito** | Medium | AWS ecosystem |
| **Auth0** | Medium | Enterprise apps |

## Quick Start

```bash
# Install dependencies
npm install

# Copy and configure environment variables
cp .env.example .env
# Edit .env with your provider credentials

# Start development server
npm run dev
```

## Project Structure

```
oauth-basic/
├── main.ts              # Server entry point
├── mcp/
│   ├── auth/
│   │   └── index.ts     # Auth service with protected tools
│   └── example/
│       └── index.ts     # Default example
└── .env.example         # Environment template
```

## Available Tools

| Tool | Auth Required | Description |
|------|---------------|-------------|
| `getPublicInfo` | ❌ No | Public data anyone can access |
| `getProfile` | ✅ Yes | Get authenticated user's profile |
| `createNote` | ✅ Yes | Create a note (linked to user) |
| `quickPing` | ✅ Yes | Fast token validation only |
| `getDashboard` | ✅ Yes | Admin dashboard (class-protected) |
| `getSettings` | ✅ Yes | System settings (class-protected) |

## How Authentication Works

### 1. Client sends token in `_meta`

```json
{
  "method": "tools/call",
  "params": {
    "name": "getProfile",
    "arguments": {},
    "_meta": {
      "authorization": {
        "type": "bearer",
        "token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9..."
      }
    }
  }
}
```

### 2. Server validates token and injects `authUser`

```typescript
@Tool({ description: "Get profile" })
@Authenticated(authProvider)
async getProfile() {
  // authUser is automatically available!
  return {
    userId: authUser.sub,
    email: authUser.email
  };
}
```

### 3. Response includes user-specific data

```json
{
  "userId": "user_abc123",
  "email": "user@example.com"
}
```

## Code Example

```typescript
import { Tool } from "@leanmcp/core";
import { AuthProvider, Authenticated } from "@leanmcp/auth";

// Initialize provider
const authProvider = new AuthProvider('clerk', {
  frontendApi: process.env.CLERK_FRONTEND_API,
  secretKey: process.env.CLERK_SECRET_KEY
});
await authProvider.init();

export class MyService {
  // Public - no auth
  @Tool({ description: "Public endpoint" })
  async publicMethod() {
    return { message: "Anyone can access this" };
  }

  // Protected - requires valid JWT
  @Tool({ description: "Protected endpoint" })
  @Authenticated(authProvider)
  async protectedMethod() {
    // authUser is automatically available
    return { 
      message: "Hello " + authUser.email,
      userId: authUser.sub 
    };
  }
}
```

## Testing

### With MCP Inspector
```bash
npx @modelcontextprotocol/inspector http://localhost:3001/mcp
```

### With curl (public endpoint)
```bash
curl -X POST http://localhost:3001/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"getPublicInfo","arguments":{}}}'
```

### With curl (protected endpoint)
```bash
curl -X POST http://localhost:3001/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc":"2.0",
    "id":1,
    "method":"tools/call",
    "params":{
      "name":"getProfile",
      "arguments":{},
      "_meta":{
        "authorization":{
          "type":"bearer",
          "token":"YOUR_JWT_TOKEN_HERE"
        }
      }
    }
  }'
```

## Error Codes

| Code | When | Message |
|------|------|---------|
| `MISSING_TOKEN` | No token provided | "Authentication required" |
| `INVALID_TOKEN` | Token expired/invalid | "Invalid or expired token" |
| `VERIFICATION_FAILED` | Verification error | "Token verification failed" |

## License

MIT
