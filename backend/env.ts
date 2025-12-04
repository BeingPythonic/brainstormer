import { z } from "zod";

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

  PORT: z
    .string()
    .default("4000")
    .transform((x: string) => Number(x)),

  DATABASE_URL: z.string().url()
});

export type Env = z.infer<typeof EnvSchema>;

let cached: Env | null = null;

export function env(): Env {
  if (cached) return cached;

  const parsed = EnvSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error("Invalid environment configuration:", parsed.error.format());
    throw new Error("Environment validation failed");
  }

  cached = parsed.data;
  return cached;
}