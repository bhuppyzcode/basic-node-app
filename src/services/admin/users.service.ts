import { CreateUser, UpdateUser } from "../../types/user.types.js";
import { USER_ROLES } from "../../constants/user.constants.js";
import * as cryptoServices from "../../utils/crypto.util.js";
import AppError from "../../errors/AppError.js";
import database from "../../config/db.js";

// Create user ——————————————————————————————
export async function createOne(data: CreateUser) {
  const id = cryptoServices.generateId();
  const body = { ...data, id }

  // Password hashing
  const password = await cryptoServices.hashPassword(data.password);
  body.password = password;

  const keys = Object.keys(body);
  const values = Object.values(body);

  const user = await database
    .prepare(`
      INSERT INTO users (${keys.join(", ")})
      VALUES (${keys.map(() => "?")})
    `)
    .run(...values);

  if (!user.changes) {
    throw new AppError("User insertion failed!", 404, "NOT_FOUND")
  }

  return { user };
}

// Get all users ——————————————————————————————
export async function getAll() {
  const users = await database
    .prepare(`
    SELECT id, username, role, created_at
    FROM users
    WHERE role = ?
  `)
    .all(USER_ROLES.USER);

  return { users };
}

// Get single user ——————————————————————————————
export async function getOne(id: string) {
  const user = await database
    .prepare(`
    SELECT id, username, role, created_at
    FROM users
    WHERE id = ?
  `)
    .get(id) as CreateUser & { id: string };

  if (!user) {
    throw new AppError("User does not exists!", 404, "NOT_FOUND")
  }

  return { user };
}

// Delete single user ——————————————————————————————
export async function deleteOne(id: string) {

  await database
    .prepare(`
    DELETE FROM users
    WHERE id = ?
  `)
    .get(id);

  return { user: `user deleted with the id: ${id}` };
}

// Update single user ——————————————————————————————
export async function updateOne(id: string, data: UpdateUser) {
  const updates = Object.entries(data);

  const setClause = updates
    .map(([key]) => `${key} = ?`)
    .join(", ");

  const values = updates.map(([, value]) => value);

  const updated = await database
    .prepare(`
      UPDATE users
      SET ${setClause}
      WHERE id = ?
    `)
    .run(...values, id);

  if (!updated.changes) {
    throw new AppError("User does not exists!", 404, "NOT_FOUND")
  }

  return { "user": `user updated with the id: ${id}` };
}