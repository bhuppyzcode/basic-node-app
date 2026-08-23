import * as userConstants from "../../constants/user.constants.js";
import { z } from "zod";

export const userIdParamsSchema = z.object({
  id: z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid user id"),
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

export const createUserSchema = userSchema.extend({
  password: z
    .string({ error: "Password is required" })
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(100, "Password must not exceed 100 characters")
});
export const updateUserSchema = userSchema.partial();