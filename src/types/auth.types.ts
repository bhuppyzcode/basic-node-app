import type { z } from "zod";
import * as authSchemas from "../validators/auth.validator.js";

const LoginSchema = authSchemas.login
const SignupSchema = authSchemas.signup

export type LoginInput = z.infer<typeof LoginSchema>;
export type SignupInput = z.infer<typeof SignupSchema>;