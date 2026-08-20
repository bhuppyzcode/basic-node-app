import { CreateUser, UpdateUser } from "../../types/user.types.js";

// Create user ——————————————————————————————
export function createOne(data: CreateUser) {
  return { user: data }
}

// Get all users ——————————————————————————————
export function getAll() {
  return ["All users list will be here"]
}

// Get single user ——————————————————————————————
export function getOne(id: string) {
  return { user: `user with the id: ${id}` }
}

// Delete single user ——————————————————————————————
export function deleteOne(id: string) {
  return { user: `user deleted with the id: ${id}` }
}

// Update single user ——————————————————————————————
export function updateOne(_: string, data: UpdateUser) {
  return { user: data }
}