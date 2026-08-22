import { USER_ROLES } from "../constants/user.constants.js";
import { Request, Response, NextFunction } from "express";
import AppError from "../errors/AppError.js";

function authorize(...allowedRoles: USER_ROLES[]) {
  return (req: Request, _: Response, next: NextFunction) => {
    const userRole = req.user?.role as USER_ROLES;

    if (!userRole || !allowedRoles.includes(userRole)) {
      throw new AppError(
        "You do not have permission to access this resource!",
        403,
        "PERMISSION_DENIED"
      );
    }

    next();
  };
};

export default authorize;