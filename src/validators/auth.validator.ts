import { z } from "zod";

const credentialsSchema = z.object({
  username: z
    .string({ error: "Username is required" })
    .trim()
    .min(1, "Username is required")
    .min(6, "Username must be at least 6 characters")
    .max(50, "Username must not exceed 50 characters"),

  password: z
    .string({ error: "Password is required" })
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(100, "Password must not exceed 100 characters"),
});

export const login = credentialsSchema;
export const signup = credentialsSchema;