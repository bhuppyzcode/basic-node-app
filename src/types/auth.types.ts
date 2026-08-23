import * as authSchemas from "../validators/auth.validator.js";
import { USER_ROLES } from "../constants/user.constants.js";
import type { z } from "zod";

// Token ——————————————————————————————
export interface TokenPayload {
  id: string;
  role: USER_ROLES;
}

// User Schemas ——————————————————————————————
export type LoginInput = z.infer<typeof authSchemas.login>;
export type SignupInput = z.infer<typeof authSchemas.signup>;