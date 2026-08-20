import { LoginInput, SignupInput } from "../../types/auth.types.js";
import users from "../../../temp-database.json"with { type: "json" };
import { USER_ROLES } from "../../constants/user.constants.js";
import AppError from "../../errors/AppError.js";

// Admin login ——————————————————————————————
// Move this service to admin/auth.service
export function adminLogin(data: LoginInput) {
  const exists = users.find(({ username }) => data.username === username);

  if (exists?.role !== USER_ROLES.ADMIN) {
    throw new AppError("Unauthorized login!", 403, "UNAUTHORIZED")
  }

  if (exists.password !== data.password) {
    throw new AppError("Invalid credentials!", 400, "INVALID_CREDS")
  }

  const { password, ...user } = { ...exists }

  return user;
}

// User login ——————————————————————————————
export function login(data: LoginInput) {
  const exists = users.find(({ username }) => data.username === username);

  if (!exists) {
    throw new AppError("User does not exists!", 404, "NOT_FOUND")
  }

  if (exists.password !== data.password) {
    throw new AppError("Invalid credentials", 400, "INVALID_CREDS")
  }

  const { password, ...user } = { ...exists }

  return user;
}

// User Signup ——————————————————————————————
export function signup(data: SignupInput) {

  return data;
}