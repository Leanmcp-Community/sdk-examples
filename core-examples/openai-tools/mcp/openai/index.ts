import { Tool, Resource, SchemaConstraint, Optional } from "@leanmcp/core";
import fs from "fs";
import path from "path";

/**
 * OpenAI Image Generation Service
 * 
 * Tools for generating and editing images using OpenAI's gpt-image-1 and DALL-E models.
 * Requires OPENAI_API_KEY in environment variables.
 */

// --- Input Schemas ---

class GenerateImageInput {
  @SchemaConstraint({ 
    description: "Text description of the image to generate",
    minLength: 1,
    maxLength: 32000
  })
  prompt!: string;

  @Optional()
  @SchemaConstraint({ 
    description: "Model to use for generation",
    enum: ["gpt-image-1", "dall-e-3", "dall-e-2"],
    default: "gpt-image-1"
  })
  model?: "gpt-image-1" | "dall-e-3" | "dall-e-2";

  @Optional()
  @SchemaConstraint({ 
    description: "Image size",
    enum: ["1024x1024", "1536x1024", "1024x1536"],
    default: "1024x1024"
  })
  size?: "1024x1024" | "1536x1024" | "1024x1536";

  @Optional()
  @SchemaConstraint({ 
    description: "Image quality",
    enum: ["auto", "high", "medium", "low"],
    default: "auto"
  })
  quality?: "auto" | "high" | "medium" | "low";

  @Optional()
  @SchemaConstraint({ 
    description: "Background transparency",
    enum: ["auto", "transparent", "opaque"],
    default: "auto"
  })
  background?: "auto" | "transparent" | "opaque";
}

class EditImageInput {
  @SchemaConstraint({ 
    description: "Base64-encoded image data to edit"
  })
  imageBase64!: string;

  @SchemaConstraint({ 
    description: "Text description of the edit to make",
    minLength: 1,
    maxLength: 32000
  })
  prompt!: string;

  @Optional()
  @SchemaConstraint({ 
    description: "Image size",
    enum: ["1024x1024", "1536x1024", "1024x1536"],
    default: "1024x1024"
  })
  size?: "1024x1024" | "1536x1024" | "1024x1536";
}

// --- Service ---

export class OpenAIImageService {
  private apiKey: string;
  private baseUrl = "https://api.openai.com/v1";
  private outputDir: string;

  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY || "";
    if (!this.apiKey) {
      console.warn("[OpenAIImageService] OPENAI_API_KEY not set in environment");
    }
    
    // Create output directory for generated images
    this.outputDir = path.join(process.cwd(), "generated-images");
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir, { recursive: true });
    }
  }

  @Tool({ 
    description: "Generate an image from a text prompt using OpenAI's image models (gpt-image-1, DALL-E 3, DALL-E 2)",
    inputClass: GenerateImageInput 
  })
  async generateImage(input: GenerateImageInput) {
    if (!this.apiKey) {
      throw new Error("OPENAI_API_KEY not configured");
    }

    const model = input.model || "gpt-image-1";
    const size = input.size || "1024x1024";
    const quality = input.quality || "auto";

    console.log(`[OpenAI] Generating image with ${model}: "${input.prompt.substring(0, 50)}..."`);

    const response = await fetch(`${this.baseUrl}/images/generations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model,
        prompt: input.prompt,
        n: 1,
        size,
        quality,
        ...(model === "gpt-image-1" && input.background ? { background: input.background } : {}),
        // gpt-image-1 returns b64_json by default
        ...(model !== "gpt-image-1" ? { response_format: "b64_json" } : {})
      })
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(`OpenAI API error: ${response.status} - ${JSON.stringify(error)}`);
    }

    const result = await response.json();
    
    // Extract the base64 image data
    const imageData = result.data?.[0]?.b64_json || result.data?.[0]?.url;
    
    if (!imageData) {
      throw new Error("No image data in response");
    }

    // Save image to disk
    const timestamp = Date.now();
    const filename = `image_${timestamp}.png`;
    const filepath = path.join(this.outputDir, filename);
    
    if (result.data[0].b64_json) {
      const imageBuffer = Buffer.from(result.data[0].b64_json, "base64");
      fs.writeFileSync(filepath, imageBuffer);
      console.log(`[OpenAI] Image saved to: ${filepath}`);
    }

    return {
      content: [{
        type: "text" as const,
        text: JSON.stringify({
          success: true,
          model,
          size,
          quality,
          created: result.created,
          // File path where image is saved
          savedTo: filepath,
          filename,
          usage: result.usage || null
        }, null, 2)
      }]
    };
  }

  @Tool({ 
    description: "Edit an existing image based on a text prompt (requires base64-encoded image)",
    inputClass: EditImageInput 
  })
  async editImage(input: EditImageInput) {
    if (!this.apiKey) {
      throw new Error("OPENAI_API_KEY not configured");
    }

    console.log(`[OpenAI] Editing image: "${input.prompt.substring(0, 50)}..."`);

    // For image edits, we need to send as form data
    const formData = new FormData();
    
    // Convert base64 to Blob
    const imageBlob = this.base64ToBlob(input.imageBase64, "image/png");
    formData.append("image", imageBlob, "image.png");
    formData.append("model", "gpt-image-1");
    formData.append("prompt", input.prompt);
    formData.append("size", input.size || "1024x1024");

    const response = await fetch(`${this.baseUrl}/images/edits`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${this.apiKey}`
      },
      body: formData
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(`OpenAI API error: ${response.status} - ${JSON.stringify(error)}`);
    }

    const result = await response.json();

    // Save edited image to disk
    const timestamp = Date.now();
    const filename = `edited_${timestamp}.png`;
    const filepath = path.join(this.outputDir, filename);
    
    if (result.data?.[0]?.b64_json) {
      const imageBuffer = Buffer.from(result.data[0].b64_json, "base64");
      fs.writeFileSync(filepath, imageBuffer);
      console.log(`[OpenAI] Edited image saved to: ${filepath}`);
    }

    return {
      content: [{
        type: "text" as const,
        text: JSON.stringify({
          success: true,
          model: "gpt-image-1",
          size: input.size || "1024x1024",
          created: result.created,
          savedTo: filepath,
          filename,
          usage: result.usage || null
        }, null, 2)
      }]
    };
  }

  @Resource({ description: "OpenAI API configuration status", mimeType: "application/json" })
  getApiStatus() {
    return {
      contents: [{
        uri: "openai://status",
        mimeType: "application/json",
        text: JSON.stringify({
          configured: !!this.apiKey,
          apiKeySet: this.apiKey ? `${this.apiKey.substring(0, 7)}...` : null,
          availableModels: ["gpt-image-1", "dall-e-3", "dall-e-2"],
          endpoints: {
            generate: "/v1/images/generations",
            edit: "/v1/images/edits"
          }
        }, null, 2)
      }]
    };
  }

  // Helper: Convert base64 string to Blob
  private base64ToBlob(base64: string, mimeType: string): Blob {
    // Remove data URL prefix if present
    const base64Data = base64.replace(/^data:[^;]+;base64,/, "");
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
    
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  }
}
