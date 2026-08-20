import * as authSchemas from "../validators/auth.validator.js";
import type { z } from "zod";

// Token ——————————————————————————————
export interface TokenPayload {
  id: number;
  role: string;
  type?: "access" | "refresh";
}

// User Schemas ——————————————————————————————
const LoginSchema = authSchemas.login
const SignupSchema = authSchemas.signup

export type LoginInput = z.infer<typeof LoginSchema>;
export type SignupInput = z.infer<typeof SignupSchema>;