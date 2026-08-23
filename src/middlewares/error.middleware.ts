import type { NextFunction, Request, Response } from "express";
import AppError from "../errors/AppError.js";
import chalk from "chalk";

function errorHandler(
  err: Error,
  _: Request,
  res: Response,
  __: NextFunction,
) {
  // eslint-disable-next-line no-console
  console.error(chalk.red("GlobalErrorHandler:", err));

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      statusCode: err.statusCode,
      code: err.code,
      message: err.message,
      details: err.details,
      ...(process.env.ENVIRONMENT === "development" && {
        stack: err.stack,
      }),
    });
  }

  return res.status(500).json({
    success: false,
    statusCode: 500,
    code: "INTERNAL_SERVER_ERROR",
    message: "Internal Server Error",
    ...(process.env.ENVIRONMENT === "development" && {
      stack: err.stack,
    }),
  });
}

export default errorHandler;