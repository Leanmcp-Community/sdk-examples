# Customer Assistant

MCP Server demonstrating **Prompts** in LeanMCP — template prompts that AI agents can use as starting points.

## What Are Prompts?

Prompts are reusable templates that provide context and instructions to AI agents. They can:
- Define assistant personas (customer support, code reviewer)
- Include dynamic arguments (customer name, code to review)
- Set up multi-message conversations

## Available Prompts

| Prompt | Description | Arguments |
|--------|-------------|-----------|
| `customerSupport` | Customer support persona | `customerName`, `issueCategory?` |
| `codeReview` | Code review expert | `code`, `language`, `focus?` |
| `emailDraft` | Email writing assistant | `recipientName`, `purpose`, `tone?` |
| `translator` | Translation assistant | `text`, `targetLanguage`, `sourceLanguage?` |
| `generalAssistant` | Helpful assistant | (none) |
| `docWriter` | Technical doc writer | (none) |

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Project Structure

```
customer-assistant/
├── main.ts              # Server entry point
├── mcp/
│   ├── prompts/
│   │   └── index.ts     # Prompt examples (main)
│   └── example/
│       └── index.ts     # Default example
└── package.json
```

## Code Example

```typescript
// mcp/prompts/index.ts
import { Prompt, SchemaConstraint } from "@leanmcp/core";

class CustomerSupportInput {
  @SchemaConstraint({ description: "Customer's name" })
  customerName!: string;
}

export class CustomerAssistantService {

  @Prompt({ description: "Customer support assistant" })
  customerSupport(input: CustomerSupportInput) {
    return {
      messages: [{
        role: "user" as const,
        content: {
          type: "text" as const,
          text: `You are a helpful customer support agent.
          
Customer Name: ${input.customerName}

Be polite, acknowledge concerns, and provide clear solutions.`
        }
      }]
    };
  }

  // Prompt without arguments
  @Prompt({ description: "General assistant" })
  generalAssistant() {
    return {
      messages: [{
        role: "user" as const,
        content: {
          type: "text" as const,
          text: "You are a helpful, friendly assistant."
        }
      }]
    };
  }
}
```

## Test with MCP Inspector

```bash
npx @modelcontextprotocol/inspector http://localhost:3001/mcp
```

Then:
1. Click **Prompts** tab
2. See all available prompts
3. Fill in arguments and test

## Prompt Types

| Type | Description | Example |
|------|-------------|---------|
| **Basic** | No arguments, static persona | `generalAssistant()` |
| **With Args** | Dynamic content from inputs | `customerSupport(input)` |
| **Multi-message** | Conversation starter | `codeReview(input)` with system + user messages |

## License

MIT
