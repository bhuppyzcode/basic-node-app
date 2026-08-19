export interface SuccessResponse {
  success: true;
  message: string;
  data: unknown;
}

export interface ErrorResponse {
  success: false;
  message: string;
  code: string;
  error: {
    details?: unknown;
  };
}

export type ApiResponse = | SuccessResponse | ErrorResponse;