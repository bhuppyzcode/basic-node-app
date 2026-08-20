import type { NextFunction, Request, Response } from "express";
import AppError from "../errors/AppError.js";
import type { ZodType } from "zod";

type ValidateTarget = "body" | "params" | "query";

function validate(schema: ZodType, target: ValidateTarget = "body") {
  return (req: Request, _: Response, next: NextFunction) => {
    const result = schema.safeParse(req[target]);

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

    if (target === "body") req.body = result.data;

    next();
  }
}

export default validate;