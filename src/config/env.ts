const readEnv = (key: string, fallback = "") => process.env[key] ?? fallback;

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  isDevelopment: (process.env.NODE_ENV ?? "development") === "development",
  isProduction: process.env.NODE_ENV === "production",
  appName: readEnv("NEXT_PUBLIC_APP_NAME", "CareerDNA"),
  appUrl: readEnv("NEXT_PUBLIC_APP_URL", "http://localhost:3000"),
  apiBaseUrl: readEnv("NEXT_PUBLIC_API_BASE_URL", "http://localhost:3000/api"),
} as const;

export type AppEnv = typeof env;
