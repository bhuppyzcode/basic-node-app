import * as usersServices from "../../services/admin/users.service.js";
import type { NextFunction, Request, Response } from "express";
import sendResponse from "../../utils/response.util.js";

// Create user ——————————————————————————————
export async function createOne(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await usersServices.createOne(req.body);

    return sendResponse(res, 200, "User created!", data);
  } catch (error) {
    next(error);
  }
}

// Get all users ——————————————————————————————
export async function getAll(_: Request, res: Response, next: NextFunction) {
  try {
    const data = await usersServices.getAll();

    return sendResponse(res, 200, "Users list!", data);
  } catch (error) {
    next(error);
  }
}

// Get single user ——————————————————————————————
export async function getOne(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const data = await usersServices.getOne(String(id));

    return sendResponse(res, 200, "User found!", data);
  } catch (error) {
    next(error);
  }
}

// Delete single user ——————————————————————————————
export async function deleteOne(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const data = await usersServices.deleteOne(String(id));

    return sendResponse(res, 200, "User deleted!", data);
  } catch (error) {
    next(error);
  }
}

// Update single user ——————————————————————————————
export async function updateOne(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const data = await usersServices.updateOne(String(id), req.body);

    return sendResponse(res, 200, "User updated!", data);
  } catch (error) {
    next(error);
  }
}