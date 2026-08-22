import { verifyAccessToken } from "../services/auth/token.service.js";
import { getOne } from "../services/admin/users.service.js";
import { Request, Response, NextFunction } from "express";
import AppError from "../errors/AppError.js";

function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  try {
    const token =
      req.cookies?.token ??
      (req.headers.authorization?.startsWith("Bearer ")
        ? req.headers.authorization.slice(7)
        : undefined);

    if (!token) {
      throw new AppError(
        "Authentication required",
        401,
        "UNAUTHORIZED"
      );
    }

    const decoded = verifyAccessToken(token, "access");
    const { user } = getOne(String(decoded?.id))

    req.user = user;
    next();
  } catch (error) {
    next(error)
  }
};

export default authenticate;