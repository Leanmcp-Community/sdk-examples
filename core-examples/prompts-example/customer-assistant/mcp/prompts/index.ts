import { Prompt, SchemaConstraint, Optional } from "@leanmcp/core";

/**
 * Customer Assistant Prompt Service
 * 
 * Demonstrates different types of Prompts in LeanMCP:
 * - Basic system prompts
 * - Prompts with arguments
 * - Multi-message conversation starters
 * - Specialized assistant personas
 * 
 * Prompts are templates that AI agents can use as starting points.
 * Input schema is automatically inferred from parameter types.
 */

// --- Input Schemas ---

class CustomerSupportInput {
  @SchemaConstraint({ description: "Customer's name" })
  customerName!: string;

  @Optional()
  @SchemaConstraint({ description: "Customer's issue category", enum: ["billing", "technical", "general", "refund"] })
  issueCategory?: string;
}

class CodeReviewInput {
  @SchemaConstraint({ description: "Code to review" })
  code!: string;

  @SchemaConstraint({ description: "Programming language" })
  language!: string;

  @Optional()
  @SchemaConstraint({ description: "Focus areas", enum: ["bugs", "performance", "security", "style", "all"], default: "all" })
  focus?: string;
}

class EmailDraftInput {
  @SchemaConstraint({ description: "Recipient name" })
  recipientName!: string;

  @SchemaConstraint({ description: "Email purpose or topic" })
  purpose!: string;

  @Optional()
  @SchemaConstraint({ description: "Tone of email", enum: ["formal", "friendly", "urgent"], default: "friendly" })
  tone?: string;
}

class TranslationInput {
  @SchemaConstraint({ description: "Text to translate" })
  text!: string;

  @SchemaConstraint({ description: "Target language" })
  targetLanguage!: string;

  @Optional()
  @SchemaConstraint({ description: "Source language (auto-detect if not specified)" })
  sourceLanguage?: string;
}

// --- Service ---

export class CustomerAssistantService {

  /**
   * Prompt: Customer Support Assistant
   * Creates a helpful customer support persona
   */
  @Prompt({ description: "Customer support assistant with context about the customer" })
  customerSupport(input: CustomerSupportInput) {
    const categoryContext = input.issueCategory 
      ? `The customer has a ${input.issueCategory} related issue.`
      : "The customer hasn't specified their issue category yet.";

    return {
      messages: [{
        role: "user" as const,
        content: {
          type: "text" as const,
          text: `You are a helpful and empathetic customer support agent for LeanMCP.

Customer Name: ${input.customerName}
${categoryContext}

Guidelines:
- Be polite and professional
- Acknowledge the customer's concerns
- Provide clear, step-by-step solutions
- Offer to escalate if needed
- End with confirmation that the issue is resolved

Start by greeting ${input.customerName} and asking how you can help today.`
        }
      }]
    };
  }

  /**
   * Prompt: Code Review Expert
   * Creates a senior developer persona for code reviews
   */
  @Prompt({ description: "Code review expert for analyzing code quality" })
  codeReview(input: CodeReviewInput) {
    const focusArea = input.focus || "all";
    const focusText = focusArea === "all" 
      ? "bugs, performance, security, and code style"
      : focusArea;

    return {
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: `You are a senior software engineer conducting a code review.`
          }
        },
        {
          role: "assistant" as const,
          content: {
            type: "text" as const,
            text: `I'll review the code for ${focusText}. I'll provide constructive feedback with specific line references and improvement suggestions.`
          }
        },
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: `Please review this ${input.language} code:\n\n\`\`\`${input.language}\n${input.code}\n\`\`\``
          }
        }
      ]
    };
  }

  /**
   * Prompt: Email Draft Assistant
   * Creates an email writing assistant
   */
  @Prompt({ description: "Email drafting assistant" })
  emailDraft(input: EmailDraftInput) {
    const toneGuide = {
      formal: "professional, respectful, and business-appropriate",
      friendly: "warm, approachable, and conversational",
      urgent: "direct, clear, and action-oriented"
    };

    return {
      messages: [{
        role: "user" as const,
        content: {
          type: "text" as const,
          text: `You are an email writing assistant. Draft an email with these details:

Recipient: ${input.recipientName}
Purpose: ${input.purpose}
Tone: ${toneGuide[input.tone as keyof typeof toneGuide] || toneGuide.friendly}

Create a well-structured email with:
- Appropriate greeting
- Clear main message
- Call to action if applicable
- Professional closing`
        }
      }]
    };
  }

  /**
   * Prompt: Translation Assistant
   * Creates a translation persona
   */
  @Prompt({ description: "Translation assistant for multi-language support" })
  translator(input: TranslationInput) {
    const sourceInfo = input.sourceLanguage 
      ? `from ${input.sourceLanguage}`
      : "(auto-detect source language)";

    return {
      messages: [{
        role: "user" as const,
        content: {
          type: "text" as const,
          text: `You are a professional translator. Translate the following text ${sourceInfo} to ${input.targetLanguage}.

Maintain:
- Original meaning and tone
- Cultural appropriateness
- Natural phrasing in the target language

Text to translate:
"${input.text}"

Provide the translation, followed by any notes about cultural nuances if relevant.`
        }
      }]
    };
  }

  /**
   * Prompt: General Assistant (no arguments)
   * Basic helpful assistant persona
   */
  @Prompt({ description: "General helpful assistant" })
  generalAssistant() {
    return {
      messages: [{
        role: "user" as const,
        content: {
          type: "text" as const,
          text: `You are a helpful, friendly, and knowledgeable assistant. You help users with:
- Answering questions clearly and accurately
- Breaking down complex topics into simple explanations
- Providing step-by-step guidance when needed
- Being honest when you don't know something

Always be respectful and patient. Ask clarifying questions if the user's request is unclear.`
        }
      }]
    };
  }

  /**
   * Prompt: Technical Documentation Writer
   * Creates a documentation specialist persona
   */
  @Prompt({ description: "Technical documentation writer" })
  docWriter() {
    return {
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: "You are a technical documentation specialist."
          }
        },
        {
          role: "assistant" as const,
          content: {
            type: "text" as const,
            text: `I write clear, concise technical documentation. I focus on:
- Clear structure with headings and sections
- Code examples with explanations
- Step-by-step instructions
- Common gotchas and troubleshooting
- API reference formatting

What would you like me to document?`
          }
        }
      ]
    };
  }
}
