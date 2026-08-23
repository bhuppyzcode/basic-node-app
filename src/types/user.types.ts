import * as userSchemas from "../validators/common/users.validator.js";
import type { z } from "zod";

export type CreateUser = z.infer<typeof userSchemas.createUserSchema>;
export type UpdateUser = z.infer<typeof userSchemas.updateUserSchema>;