import { CreateUser, UpdateUser } from "../../types/user.types.js";
import { USER_ROLES } from "../../constants/user.constants.js";
import { generateId } from "../../utils/crypto.util.js";
import AppError from "../../errors/AppError.js";
import database from "../../config/db.js";

// Create user ——————————————————————————————
export function createOne(data: CreateUser) {
  const id = generateId();
  const body = { ...data, id }
  const keys = Object.keys(body);
  const values = Object.values(body);

  const user = database
    .prepare(`
      INSERT INTO users (${keys.join(", ")})
      VALUES (${keys.map(() => "?")})
    `)
    .run(...values);

  if (!user.changes) {
    throw new AppError("User does not exists!", 404, "NOT_FOUND")
  }

  return { user };
}

// Get all users ——————————————————————————————
export function getAll() {
  const users = database.prepare(`
    SELECT id, username, role, created_at
    FROM users
    WHERE role = ?
  `).all(USER_ROLES.USER);

  return { users };
}

// Get single user ——————————————————————————————
export function getOne(id: string) {
  const user = database.prepare(`
    SELECT id, username, role, created_at
    FROM users
    WHERE id = ?
  `).get(id) as CreateUser & { id: string };

  if (!user) {
    throw new AppError("User does not exists!", 404, "NOT_FOUND")
  }

  return { user };
}

// Delete single user ——————————————————————————————
export function deleteOne(id: string) {

  database.prepare(`
    DELETE FROM users
    WHERE id = ?
  `).get(id);

  return { user: `user deleted with the id: ${id}` };
}

// Update single user ——————————————————————————————
export function updateOne(id: string, data: UpdateUser) {
  const updates = Object.entries(data);

  const setClause = updates
    .map(([key]) => `${key} = ?`)
    .join(", ");

  const values = updates.map(([, value]) => value);

  const updated = database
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