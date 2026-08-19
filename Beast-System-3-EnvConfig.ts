// Beast-System-3-EnvConfig.ts
// Environment configuration loader for Beast System 3.0

export class EnvConfig {
  private static requiredVars = [
    "BEAST3_API_TOKEN",
    "BEAST3_ENV",
    "BEAST3_DB_URL"
  ];

  private static config: Record<string, string> = {};

  // ---- LOAD AND VALIDATE ENVIRONMENT ----
  static load(): void {
    for (const key of this.requiredVars) {
      const value = process.env[key];

      if (!value || value.trim() === "") {
        throw new Error(`Missing required environment variable: ${key}`);
      }

      this.config[key] = value;
    }
  }

  // ---- GET CONFIG VALUE ----
  static get(key: string): string {
    const value = this.config[key];
    if (!value) {
      throw new Error(`Environment variable not loaded: ${key}`);
    }
    return value;
  }

  // ---- OPTIONAL CONFIG WITH DEFAULT ----
  static optional(key: string, defaultValue: string): string {
    return process.env[key] || defaultValue;
  }

  // ---- LIST ALL LOADED CONFIG ----
  static list(): Record<string, string> {
    return { ...this.config };
  }
}

// Auto-load on import
EnvConfig.load();
