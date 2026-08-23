import * as tokenServices from "../../services/auth/token.service.js";
import * as authServices from "../../services/auth/auth.service.js";
import type { NextFunction, Request, Response } from "express";
import sendResponse from "../../utils/response.util.js";
import AppError from "../../errors/AppError.js";

// Admin login ——————————————————————————————
// Move this service to admin/auth.service
export async function adminLogin(req: Request, res: Response, next: NextFunction) {
  try {
    const { username, password } = req.body;

    const { user } = await authServices.adminLogin({ username, password });
    const tokens = tokenServices.generateTokens(user);

    res
      .cookie("accessToken", tokens.accessToken, {
        httpOnly: true,
        secure: process.env.ENVIRONMENT === "production",
        sameSite: "lax",
        maxAge: 1 * 60 * 1000,
      })
      .cookie("refreshToken", tokens.refreshToken, {
        httpOnly: true,
        secure: process.env.ENVIRONMENT === "production",
        sameSite: "lax",
        maxAge: 15 * 60 * 1000,
      });

    return sendResponse(res, 200, "Login successful!", { tokens, user });
  } catch (error) {
    next(error);
  }
}

// User login ——————————————————————————————
export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { username, password } = req.body;

    const { user } = await authServices.login({ username, password });
    const tokens = tokenServices.generateTokens(user);

    res
      .cookie("accessToken", tokens.accessToken, {
        httpOnly: true,
        secure: process.env.ENVIRONMENT === "production",
        sameSite: "lax",
        maxAge: 1 * 60 * 1000,
      })
      .cookie("refreshToken", tokens.refreshToken, {
        httpOnly: true,
        secure: process.env.ENVIRONMENT === "production",
        sameSite: "lax",
        maxAge: 15 * 60 * 1000,
      });

    return sendResponse(res, 200, "Login successful!", { tokens, user });
  } catch (error) {
    next(error);
  }
}

// User Signup ——————————————————————————————
export async function signup(req: Request, res: Response, next: NextFunction) {
  try {
    const { username, password } = req.body;
    const data = await authServices.signup({ username, password });

    return sendResponse(res, 200, "Registration successful!", data)
  } catch (error) {
    next(error);
  }
}

// Admin | User Logout ——————————————————————————————
export async function logout(_: Request, res: Response, next: NextFunction) {
  try {

    res.clearCookie("accessToken");
    return sendResponse(res, 200, "Logged out successful!")
  } catch (error) {
    next(error);
  }
}

// Admin | User Logout refresh token ——————————————————————————————
export function refreshToken(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const token = req.cookies?.refreshToken;

    if (!token) {
      throw new AppError(
        "Refresh token required!",
        401,
        "UNAUTHORIZED",
      );
    }

    const payload = tokenServices.verifyToken(token, "refresh");

    if (payload) {
      const accessToken = tokenServices.generateToken({
        id: payload.id,
        role: payload.role,
      }, "access");

      res
        .cookie("accessToken", accessToken, {
          httpOnly: true,
          secure: process.env.ENVIRONMENT === "production",
          sameSite: "lax",
          maxAge: 15 * 60 * 1000,
        });

      return sendResponse(res, 200, "Token refreshed!", { accessToken });
    }
  } catch (error) {
    next(error);
  }
}