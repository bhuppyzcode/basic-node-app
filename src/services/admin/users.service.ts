import data from "../../../temp-database.json"with { type: "json" };
import { USER_ROLES } from "../../constants/user.constants.js";
import { CreateUser, UpdateUser } from "../../types/user.types.js";

// Create user ——————————————————————————————
export function createOne(data: CreateUser) {
  return { user: data }
}

// Get all users ——————————————————————————————
export function getAll() {
  const users = data.filter(({ role }) => role === USER_ROLES.USER)
  return { users };
}

// Get single user ——————————————————————————————
export function getOne(id: string) {
  const user = data.find(({ id: userId }) => userId === Number(id))
  return { user };
}

// Delete single user ——————————————————————————————
export function deleteOne(id: string) {
  let index = data.findIndex(user => user.id === 2);

  if (index !== -1) data.splice(index, 1);
  return { user: `user deleted with the id: ${id}` };
}

// Update single user ——————————————————————————————
export function updateOne(id: string, newData: UpdateUser) {
  let exist = data.find(({ id: userId }) => userId === Number(id))
  if (exist) {
    const newUser = { ...exist, ...newData }
    Object.assign(exist, newUser)
  }
  return { user: exist };
}