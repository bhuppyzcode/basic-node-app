import { SuccessResponse } from "../types/response.types.js";
import type { Response } from "express";

function sendResponse(
  res: Response,
  statusCode: number,
  message: string,
  data: unknown = null,
) {
  const response: SuccessResponse = {
    success: true,
    message,
    data,
  };

  return res.status(statusCode).json(response);
}

export default sendResponse;