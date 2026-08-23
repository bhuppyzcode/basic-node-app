import { LoginInput, SignupInput } from "../../types/auth.types.js";
import { USER_ROLES } from "../../constants/user.constants.js";
import { generateId } from "../../utils/crypto.util.js";
import { CreateUser } from "../../types/user.types.js";
import AppError from "../../errors/AppError.js";
import database from "../../config/db.js";

// Admin login ——————————————————————————————
// Move this service to admin/auth.service
export function adminLogin(data: LoginInput) {
  const exists = database.prepare(`
    SELECT * From users
    WHERE username = ?
  `).get(data.username) as CreateUser & { id: string };

  if (exists?.role !== USER_ROLES.ADMIN) {
    throw new AppError("Unauthorized login!", 403, "UNAUTHORIZED")
  }

  if (exists.password !== data.password) {
    throw new AppError("Invalid credentials!", 400, "INVALID_CREDS")
  }

  const { password: _, ...user } = { ...exists }

  return { user };
}

// User login ——————————————————————————————
export function login(data: LoginInput) {
  const exists = database.prepare(`
    SELECT * From users
    WHERE username = ?
  `).get(data.username) as CreateUser & { id: string };

  if (!exists) {
    throw new AppError("User does not exists!", 404, "NOT_FOUND")
  }

  if (exists.password !== data.password) {
    throw new AppError("Invalid credentials", 400, "INVALID_CREDS")
  }

  const { password: _, ...user } = { ...exists }

  return { user };
}

// User Signup ——————————————————————————————
export function signup(data: SignupInput) {
  const id = generateId();

  const user = database.prepare(`
    INSERT INTO users(id, username, password, role)
    VALUES(?, ?, ?, ?)
  `).run(id, data.username, data.password, "user");

  return { user };
}