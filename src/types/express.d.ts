import { CreateUser } from "./user.types.ts";

declare global {
  namespace Express {
    interface Request {
      user?: CreateUser & {
        id: string;
      } | undefined
    }
  }
}