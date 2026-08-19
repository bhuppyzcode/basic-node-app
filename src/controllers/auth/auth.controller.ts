import * as authServices from "../../services/auth/auth.service.js";
import type { NextFunction, Request, Response } from "express";
import sendResponse from "../../utils/response.util.js";

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { username, password } = req.body;

    const data = authServices.login({ username, password });

    return sendResponse(res, 200, "Login successful!", data)

  } catch (error) {
    next(error)
  }
}

export async function signup(req: Request, res: Response, next: NextFunction) {
  try {
    const { username, password } = req.body;

    const data = authServices.signup({ username, password });

    return sendResponse(res, 200, "Registration successful!", data)

  } catch (error) {
    next(error)
  }
}