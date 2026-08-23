import { LoginInput, SignupInput } from "../../types/auth.types.js";
import { USER_ROLES } from "../../constants/user.constants.js";
import * as cryptoServices from "../../utils/crypto.util.js";
import { generateId } from "../../utils/crypto.util.js";
import { CreateUser } from "../../types/user.types.js";
import AppError from "../../errors/AppError.js";
import database from "../../config/db.js";

// Admin login ——————————————————————————————
// Move this service to admin/auth.service
export async function adminLogin(data: LoginInput) {
  const exists = database.prepare(`
    SELECT * From users
    WHERE username = ?
  `).get(data.username) as CreateUser & { id: string };

  if (exists?.role !== USER_ROLES.ADMIN) {
    throw new AppError("Unauthorized login!", 403, "UNAUTHORIZED")
  }

  // Compare password
  const [salt, hashPassword] = exists.password.split(":");
  const isCorrect = await cryptoServices.verifyPassword(data.password, salt, hashPassword);

  if (!isCorrect) {
    throw new AppError("Invalid credentials!", 400, "INVALID_CREDS")
  }

  const { password: _, ...user } = { ...exists }

  return { user };
}

// User login ——————————————————————————————
export async function login(data: LoginInput) {
  const exists = database.prepare(`
    SELECT * From users
    WHERE username = ?
  `).get(data.username) as CreateUser & { id: string };

  if (!exists) {
    throw new AppError("User does not exists!", 404, "NOT_FOUND")
  }

  // Compare password
  const [salt, hashPassword] = exists.password.split(":");
  const isCorrect = await cryptoServices.verifyPassword(data.password, salt, hashPassword);

  if (!isCorrect) {
    throw new AppError("Invalid credentials", 400, "INVALID_CREDS")
  }

  const { password: _, ...user } = { ...exists }

  return { user };
}

// User Signup ——————————————————————————————
export async function signup(data: SignupInput) {
  const id = generateId();

  // Password hashing
  const password = await cryptoServices.hashPassword(data.password);
  data.password = password;

  const user = database.prepare(`
    INSERT INTO users(id, username, password, role)
    VALUES(?, ?, ?, ?)
  `).run(id, data.username, data.password, "user");

  return { user };
}