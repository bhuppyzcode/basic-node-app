import "express";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        role: string;
        password: string;
        username: string;
      } | undefined
    }
  }
}