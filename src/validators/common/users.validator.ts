import * as userConstants from "../../constants/user.constants.js";
import { z } from "zod";

export const userIdParamsSchema = z.object({
  id: z.string()
    .refine((val) => Number.isInteger(Number(val)), "ID must be an integer"),
});

export const userRoleQuerySchema = z.object({
  role: z.enum(["admin", "user"]).optional()
});

const userSchema = z.object({
  username: z
    .string({ error: "Username is required" })
    .trim()
    .min(1, "Username is required")
    .min(6, "Username must be at least 6 characters")
    .max(50, "Username must not exceed 50 characters"),

  role: z
    .enum(userConstants.USER_ROLES),
});

export const createUserSchema = userSchema;
export const updateUserSchema = userSchema.partial();