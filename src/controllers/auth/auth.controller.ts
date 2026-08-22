import * as tokenServices from "../../services/auth/token.service.js";
import * as authServices from "../../services/auth/auth.service.js";
import type { NextFunction, Request, Response } from "express";
import sendResponse from "../../utils/response.util.js";

// Admin login ——————————————————————————————
// Move this service to admin/auth.service
export async function adminLogin(req: Request, res: Response, next: NextFunction) {
  try {
    const { username, password } = req.body;

    const user = authServices.adminLogin({ username, password });
    const tokens = tokenServices.generateTokens(user);

    res.cookie("token", tokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 5 * 60 * 1000, // 15 minutes
    });

    return sendResponse(res, 200, "Login successful!", { tokens, user });

  } catch (error) {
    next(error)
  }
}

// User login ——————————————————————————————
export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { username, password } = req.body;

    const user = authServices.login({ username, password });
    const tokens = tokenServices.generateTokens(user);

    res.cookie("token", tokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 5 * 60 * 1000, // 15 minutes
    });

    return sendResponse(res, 200, "Login successful!", { tokens, user });

  } catch (error) {
    next(error)
  }
}

// User Signup ——————————————————————————————
export async function signup(req: Request, res: Response, next: NextFunction) {
  try {
    const { username, password } = req.body;

    const data = authServices.signup({ username, password });

    return sendResponse(res, 200, "Registration successful!", data)

  } catch (error) {
    next(error)
  }
}

// Admin | User Logout ——————————————————————————————
export async function logout(req: Request, res: Response, next: NextFunction) {
  try {

    res.clearCookie("token");
    return sendResponse(res, 200, "Logged out successful!")

  } catch (error) {
    next(error)
  }
}