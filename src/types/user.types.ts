import type { z } from "zod";
import * as userSchemas from "../validators/common/users.validator.js";

const CreateUserSchema = userSchemas.createUserSchema
const UpdateUserSchema = userSchemas.updateUserSchema

export type CreateUser = z.infer<typeof CreateUserSchema>;
export type UpdateUser = z.infer<typeof UpdateUserSchema>;