import { Resource } from "@leanmcp/core";

/**
 * System Configuration Resource Service
 * 
 * Demonstrates different types of Resources in LeanMCP:
 * - Static configuration
 * - Dynamic system metrics
 * - Environment info
 * - Feature flags
 * 
 * Resources are READ-ONLY data that AI agents can access.
 * The function name becomes the resource name.
 */

// Simulated feature flags (in production, load from database/config service)
const featureFlags = {
  darkMode: true,
  betaFeatures: false,
  analytics: true,
  notifications: true,
  aiAssistant: true
};

// Simulated API limits
const apiLimits = {
  requestsPerMinute: 100,
  requestsPerDay: 10000,
  maxPayloadSize: "10MB",
  maxConcurrentConnections: 50
};

export class SystemConfigService {
  
  /**
   * Resource: Server Status
   * Returns current server health and uptime
   */
  @Resource({ 
    description: "Current server status including uptime and memory usage",
    mimeType: "application/json"
  })
  getServerStatus() {
    const memUsage = process.memoryUsage();
    return {
      status: "healthy",
      uptime: process.uptime(),
      uptimeFormatted: this.formatUptime(process.uptime()),
      memory: {
        heapUsed: this.formatBytes(memUsage.heapUsed),
        heapTotal: this.formatBytes(memUsage.heapTotal),
        rss: this.formatBytes(memUsage.rss)
      },
      nodeVersion: process.version,
      platform: process.platform,
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Resource: Application Configuration
   * Returns app settings and version info
   */
  @Resource({ 
    description: "Application configuration and version information",
    mimeType: "application/json"
  })
  getAppConfig() {
    return {
      name: "system-config-resource",
      version: "1.0.0",
      environment: process.env.NODE_ENV || "development",
      port: process.env.PORT || 3001,
      apiVersion: "v1",
      documentation: "https://docs.leanmcp.com",
      supportEmail: "support@leanmcp.com"
    };
  }

  /**
   * Resource: Feature Flags
   * Returns current feature flag states
   */
  @Resource({ 
    description: "Current feature flags and their enabled/disabled states",
    mimeType: "application/json"
  })
  getFeatureFlags() {
    return {
      flags: featureFlags,
      lastUpdated: new Date().toISOString(),
      environment: process.env.NODE_ENV || "development"
    };
  }

  /**
   * Resource: API Limits
   * Returns rate limiting and quota information
   */
  @Resource({ 
    description: "API rate limits and quota information",
    mimeType: "application/json"
  })
  getApiLimits() {
    return {
      limits: apiLimits,
      tier: "standard",
      resetTime: "daily at 00:00 UTC"
    };
  }

  /**
   * Resource: Available Endpoints
   * Returns list of all available API endpoints
   */
  @Resource({ 
    description: "List of all available MCP endpoints and their descriptions",
    mimeType: "application/json"
  })
  getAvailableEndpoints() {
    return {
      mcp: {
        base: "/mcp",
        description: "MCP JSON-RPC endpoint"
      },
      health: {
        base: "/health",
        description: "Health check endpoint"
      },
      resources: [
        { name: "getServerStatus", description: "Server health and uptime" },
        { name: "getAppConfig", description: "Application configuration" },
        { name: "getFeatureFlags", description: "Feature flag states" },
        { name: "getApiLimits", description: "Rate limiting info" },
        { name: "getAvailableEndpoints", description: "This endpoint list" }
      ]
    };
  }

  // Helper: Format uptime to human readable
  private formatUptime(seconds: number): string {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    const parts = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    parts.push(`${secs}s`);
    
    return parts.join(" ");
  }

  // Helper: Format bytes to human readable
  private formatBytes(bytes: number): string {
    const units = ["B", "KB", "MB", "GB"];
    let i = 0;
    while (bytes >= 1024 && i < units.length - 1) {
      bytes /= 1024;
      i++;
    }
    return `${bytes.toFixed(2)} ${units[i]}`;
  }
}
