import type { NextFunction, Request, Response } from "express";
import AppError from "../errors/AppError.js";
import type { ZodType } from "zod";

function validate(schema: ZodType) {
  return (req: Request, _: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errorStack: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const field = String(issue.path[0]);

        errorStack[field] = issue.message;
      });

      throw new AppError(
        Object.values(errorStack)?.[0] ?? "Validation failed",
        400,
        "VALIDATION_ERROR",
        { errorStack },
      );
    }

    req.body = result.data;

    next();
  }
}

export default validate;