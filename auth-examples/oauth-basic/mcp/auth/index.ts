import { Tool, Resource } from "@leanmcp/core";
import { AuthProvider, Authenticated } from "@leanmcp/auth";

/**
 * OAuth Basic Authentication Example
 * 
 * This example demonstrates how to protect MCP tools with authentication
 * using the @leanmcp/auth package.
 * 
 * Supports: AWS Cognito, Clerk, Auth0
 * 
 * HOW IT WORKS:
 * 1. AuthProvider validates JWT tokens from your identity provider
 * 2. @Authenticated decorator protects methods - requires valid token
 * 3. authUser global variable gives you access to decoded user info
 */

// =============================================================================
// STEP 1: Initialize Auth Provider
// =============================================================================

// Choose your provider by uncommenting the appropriate section:

// --- CLERK (Recommended for getting started) ---
const authProvider = new AuthProvider('clerk', {
  frontendApi: process.env.CLERK_FRONTEND_API || 'your-app.clerk.accounts.dev',
  secretKey: process.env.CLERK_SECRET_KEY || 'sk_test_xxx'
});

// --- AWS COGNITO ---
// const authProvider = new AuthProvider('cognito', {
//   region: process.env.AWS_REGION || 'us-east-1',
//   userPoolId: process.env.COGNITO_USER_POOL_ID || 'us-east-1_XXXXXXXXX',
//   clientId: process.env.COGNITO_CLIENT_ID || 'your-client-id'
// });

// --- AUTH0 ---
// const authProvider = new AuthProvider('auth0', {
//   domain: process.env.AUTH0_DOMAIN || 'your-tenant.auth0.com',
//   clientId: process.env.AUTH0_CLIENT_ID || 'your-client-id',
//   clientSecret: process.env.AUTH0_CLIENT_SECRET || 'your-client-secret',
//   audience: process.env.AUTH0_AUDIENCE || 'https://your-api-identifier'
// });

// Initialize the provider (required before use)
await authProvider.init();

console.log(`[Auth] Provider initialized: ${authProvider.getProviderType()}`);

// =============================================================================
// STEP 2: Create Protected Service
// =============================================================================

export class SecureService {
  
  // -------------------------------------------------------------------------
  // PUBLIC TOOL - No authentication required
  // -------------------------------------------------------------------------
  @Tool({ description: "Get public information (no auth required)" })
  async getPublicInfo() {
    return {
      message: "This is public data - anyone can access it",
      serverTime: new Date().toISOString(),
      version: "1.0.0"
    };
  }

  // -------------------------------------------------------------------------
  // PROTECTED TOOL - Requires valid JWT token
  // -------------------------------------------------------------------------
  @Tool({ description: "Get user profile (requires authentication)" })
  @Authenticated(authProvider)  // <-- This decorator protects the method
  async getProfile() {
    // authUser is automatically available with decoded JWT payload
    // No need to import or declare it - it's injected by @Authenticated
    
    return {
      message: "Welcome! You are authenticated.",
      user: {
        id: authUser.sub,
        email: authUser.email,
        // Provider-specific fields:
        // Clerk: authUser.firstName, authUser.lastName, authUser.userId
        // Cognito: authUser['cognito:username'], authUser['cognito:groups']
        // Auth0: authUser.name, authUser.picture
      },
      accessedAt: new Date().toISOString()
    };
  }

  // -------------------------------------------------------------------------
  // PROTECTED TOOL - Create user data
  // -------------------------------------------------------------------------
  @Tool({ description: "Create a note (requires authentication)" })
  @Authenticated(authProvider)
  async createNote(input: { title: string; content: string }) {
    // You can use authUser to associate data with the user
    const noteId = `note_${Date.now()}`;
    
    return {
      success: true,
      note: {
        id: noteId,
        title: input.title,
        content: input.content,
        authorId: authUser.sub,
        authorEmail: authUser.email,
        createdAt: new Date().toISOString()
      }
    };
  }

  // -------------------------------------------------------------------------
  // PROTECTED TOOL - Fast validation (no user fetch)
  // -------------------------------------------------------------------------
  @Tool({ description: "Quick ping (validates token only, faster)" })
  @Authenticated(authProvider, { getUser: false })  // <-- Skip user fetch
  async quickPing() {
    // authUser is undefined when getUser: false
    // Use this for performance when you only need token validation
    return {
      pong: true,
      timestamp: Date.now()
    };
  }
}

// =============================================================================
// STEP 3: Protected Entire Class (Alternative Pattern)
// =============================================================================

@Authenticated(authProvider)  // <-- All methods in this class require auth
export class AdminService {
  
  @Tool({ description: "Get admin dashboard data" })
  async getDashboard() {
    return {
      stats: {
        users: 1234,
        activeToday: 567,
        revenue: "$12,345"
      },
      accessedBy: authUser.email
    };
  }

  @Tool({ description: "Get system settings" })
  async getSettings() {
    return {
      settings: {
        maintenanceMode: false,
        debugEnabled: true,
        maxUploadSize: "10MB"
      },
      requestedBy: authUser.sub
    };
  }

  @Resource({ description: "Admin status", mimeType: "application/json" })
  getAdminStatus() {
    return {
      service: "AdminService",
      authProvider: authProvider.getProviderType(),
      status: "active"
    };
  }
}
