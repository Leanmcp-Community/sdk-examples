# Elicitation Example

MCP Server demonstrating **elicitation** with `@leanmcp/elicitation` — collect structured user input before tool execution.

## What Is Elicitation?

Elicitation automatically collects missing required fields from users via forms before executing a tool.

```
┌─────────────────────────────────────────────────────────────┐
│  1. Client calls tool (missing fields)                       │
│  2. @Elicitation intercepts → returns form schema           │
│  3. Client displays form to user                            │
│  4. User fills form and submits                             │
│  5. Client calls tool again (complete data)                 │
│  6. Tool executes normally                                  │
└─────────────────────────────────────────────────────────────┘
```

## Available Tools

| Tool | Description | Form Fields |
|------|-------------|-------------|
| `submitContact` | Contact form | name, email, subject, message, priority |
| `bookRoom` | Hotel booking | check-in, check-out, room type, guests |
| `registerUser` | Multi-step registration | email, password, personal info, business info |
| `placeOrder` | Product order | product, quantity, coupon, billing email |
| `submitSurvey` | Feedback survey | satisfaction, features, NPS score, feedback |

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Project Structure

```
basic-elicitation/
├── main.ts              # Server entry point
├── mcp/
│   ├── elicitation/
│   │   └── index.ts     # Elicitation examples
│   └── example/
│       └── index.ts     # Default example
└── package.json
```

## How Elicitation Works

### 1. Call Tool Without Required Fields

```json
{
  "method": "tools/call",
  "params": {
    "name": "submitContact",
    "arguments": {}
  }
}
```

### 2. Server Returns Form Schema

```json
{
  "type": "elicitation",
  "title": "Contact Us",
  "description": "Please fill out the contact form",
  "fields": [
    {
      "name": "name",
      "label": "Your Name",
      "type": "text",
      "required": true
    },
    {
      "name": "email",
      "label": "Email Address",
      "type": "email",
      "required": true
    }
  ]
}
```

### 3. Call Tool With Complete Data

```json
{
  "method": "tools/call",
  "params": {
    "name": "submitContact",
    "arguments": {
      "name": "John Doe",
      "email": "john@example.com",
      "subject": "general",
      "message": "Hello, I have a question..."
    }
  }
}
```

### 4. Tool Executes and Returns Result

```json
{
  "success": true,
  "ticketId": "TICKET-1234567890",
  "message": "Thank you John Doe! Your general request has been submitted."
}
```

## Code Examples

### Simple Form

```typescript
@Tool({ description: "Submit contact form" })
@Elicitation({
  title: "Contact Us",
  fields: [
    { name: "name", label: "Name", type: "text", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "message", label: "Message", type: "textarea", required: true }
  ]
})
async submitContact(args: { name: string; email: string; message: string }) {
  return { success: true, ticketId: `TICKET-${Date.now()}` };
}
```

### Conditional Elicitation

```typescript
@Tool({ description: "Book a room" })
@Elicitation({
  condition: (args) => !args.checkIn || !args.checkOut,  // Only if dates missing
  title: "Select Dates",
  fields: [
    { name: "checkIn", label: "Check-in", type: "date", required: true },
    { name: "checkOut", label: "Check-out", type: "date", required: true }
  ]
})
async bookRoom(args: { checkIn: string; checkOut: string }) {
  return { success: true, bookingId: `BK-${Date.now()}` };
}
```

### Multi-Step Form

```typescript
@Tool({ description: "Register user" })
@Elicitation({
  strategy: "multi-step",
  builder: () => [
    {
      title: "Step 1: Account",
      fields: [
        { name: "email", label: "Email", type: "email", required: true },
        { name: "accountType", label: "Type", type: "select", options: [...] }
      ]
    },
    {
      title: "Step 2: Business Info",
      condition: (prev) => prev.accountType === "business",  // Conditional step
      fields: [
        { name: "companyName", label: "Company", type: "text", required: true }
      ]
    }
  ]
})
async registerUser(args: any) {
  return { success: true, userId: `USER-${Date.now()}` };
}
```

## Field Types

| Type | Description | Example |
|------|-------------|---------|
| `text` | Single line text | Name, username |
| `textarea` | Multi-line text | Message, description |
| `email` | Email with validation | user@example.com |
| `url` | URL with validation | https://example.com |
| `number` | Numeric input | Age, quantity |
| `boolean` | Checkbox | Subscribe, accept terms |
| `select` | Dropdown | Country, category |
| `multiselect` | Multiple selection | Tags, features |
| `date` | Date picker | Birth date, check-in |

## Validation

```typescript
{
  name: "password",
  label: "Password",
  type: "text",
  validation: {
    minLength: 8,
    maxLength: 100,
    pattern: "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).+$",
    errorMessage: "Must contain uppercase, lowercase, and number"
  }
}
```

## Test with MCP Inspector

```bash
npx @modelcontextprotocol/inspector http://localhost:3001/mcp
```

1. Call `submitContact` with empty arguments
2. See the elicitation form returned
3. Call again with complete data
4. See the success response

## License

MIT
