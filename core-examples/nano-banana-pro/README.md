# nano-banana-pro

MCP Server for Gemini Image Generation (Nano Banana & Nano Banana Pro) using LeanMCP SDK.

## Models

| Model | Gemini Name | Resolution | Best For |
|-------|-------------|------------|----------|
| **nano-banana** | gemini-2.5-flash-image | 1K | Fast, high-volume tasks |
| **nano-banana-pro** | gemini-3-pro-image-preview | Up to 4K | Professional assets, complex instructions |

## Features

- **generateImage** - Text-to-image generation with aspect ratio & resolution control
- **editImage** - Edit images with text instructions (add/remove elements, modify)
- **styleTransfer** - Apply artistic styles (Van Gogh, anime, watercolor, etc.)
- **getApiStatus** - Check API configuration and available models

## Setup

1. Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

3. Add your Gemini API key to `.env`:
   ```
   GEMINI_API_KEY=your-key-here
   ```

4. Install dependencies:
   ```bash
   npm install
   ```

5. Start the server:
   ```bash
   npm run dev
   ```

## Example Prompts

**Generate Image:**
```json
{
  "prompt": "A photorealistic close-up of a Japanese ceramicist in his workshop",
  "model": "nano-banana-pro",
  "aspectRatio": "16:9",
  "imageSize": "2K"
}
```

**Edit Image:**
```json
{
  "imageBase64": "...",
  "prompt": "Add a wizard hat to the cat",
  "model": "nano-banana"
}
```

**Style Transfer:**
```json
{
  "imageBase64": "...",
  "style": "Vincent van Gogh's Starry Night",
  "instructions": "Keep the composition but use swirling brushstrokes"
}
```

## Output

Generated images are saved to `./generated-images/` folder

## Quick Start

```bash
# Install dependencies
npm install

# Start development server (hot reload)
npm run dev

# Build for production
npm run build

# Run production server
npm start
```

## Project Structure

```
nano-banana-pro/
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
