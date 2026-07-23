// CMS Configuration Builder
interface CMSConfig {
  database: DatabaseConfig;
  cache: CacheConfig;
  security: SecurityConfig;
  theme: ThemeConfig;
}

interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  ssl: boolean;
}

interface CacheConfig {
  provider: "redis" | "memcached" | "memory";
  ttl: number;
  maxSize: number;
}

interface SecurityConfig {
  jwtSecret: string;
  sessionTimeout: number;
  enableTwoFactor: boolean;
}

interface ThemeConfig {
  name: string;
  primaryColor: string;
  layout: "grid" | "list" | "card";
}

/**
 * Builder Pattern
 * Constructs complex objects step by step. It’s like assembling a computer — you choose the CPU, RAM, storage, and other components one by one.
 *
 * When to use it
 * @example Complex configuration, SQL builder, Request Builder
 */
class CMSConfigBuilder {
  private config: Partial<CMSConfig> = {};
  setDatabase(config: DatabaseConfig): CMSConfigBuilder {
    this.config.database = config;
    return this; // Return self for chaining
  }

  setCache(
    provider: CacheConfig["provider"],
    ttl: number = 3600,
  ): CMSConfigBuilder {
    this.config.cache = { provider, ttl, maxSize: 1000 };
    return this;
  }

  setSecurity(jwtSecret: string): CMSConfigBuilder {
    this.config.security = {
      jwtSecret,
      sessionTimeout: 1800,
      enableTwoFactor: false,
    };
    return this;
  }

  setTheme(theme: ThemeConfig): CMSConfigBuilder {
    this.config.theme = theme;
    return this;
  }

  enableTwoFactor(): CMSConfigBuilder {
    if (this.config.security) {
      this.config.security.enableTwoFactor = true;
    }
    return this;
  }

  build(): CMSConfig {
    if (!this.config.database || !this.config.cache || !this.config.security) {
      throw new Error("Missing required configuration");
    }
    return this.config as CMSConfig;
  }
}

const cmsConfig = new CMSConfigBuilder()
  .setDatabase({
    host: "localhost",
    port: 5432,
    username: "cms_user",
    password: "secure_password",
    ssl: true,
  })
  .setCache("redis", 7200)
  .setSecurity("my-super-secret-jwt-key")
  .enableTwoFactor()
  .setTheme({
    name: "Modern Dark",
    primaryColor: "#2563eb",
    layout: "grid",
  })
  .build();
