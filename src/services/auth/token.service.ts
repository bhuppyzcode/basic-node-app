import type { TokenPayload } from "../../types/auth.types.js";
import AppError from "../../errors/AppError.js";
import jwt, { SignOptions } from "jsonwebtoken";

const issuer = "node-app";
const audience = "node-app-client";
const ACCESS_EXPIRY = process.env.JWT_ACCESS_EXPIRY! ?? "1m";
const REFRESH_EXPIRY = process.env.JWT_REFRESH_EXPIRY! ?? "1d";
const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET! ?? "JWT_ACCESS_SECRET";
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET! ?? "JWT_REFRESH_SECRET";

// Decode token without throw error ——————————————————————————————
export function decodeToken(token: string): TokenPayload {
  return jwt.verify(token, ACCESS_SECRET, { issuer, audience }) as TokenPayload;
}

// Generate access and refresh tokens ——————————————————————————————
export function generateTokens(
  user: TokenPayload
): { accessToken: string, refreshToken: string } {
  const accessToken = generateToken(user, "access");
  const refreshToken = generateToken(user, "refresh");

  return { accessToken, refreshToken }
}

// Generate jwt token ——————————————————————————————
export function generateToken(
  user: TokenPayload,
  type: "access" | "refresh",
): string {
  return jwt.sign(
    { id: user.id, role: user.role, type },
    type === "access" ? ACCESS_SECRET : REFRESH_SECRET,
    {
      issuer,
      audience,
      expiresIn: (
        type === "access" ? ACCESS_EXPIRY : REFRESH_EXPIRY
      ) as SignOptions["expiresIn"],
    },
  );
}


// Verify jwt token ——————————————————————————————
export function verifyToken(
  token: string,
  type: "access" | "refresh",
): TokenPayload | undefined {
  try {
    return jwt.verify(
      token,
      type === "access" ? ACCESS_SECRET : REFRESH_SECRET,
      { issuer, audience }
    ) as TokenPayload;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError)
      throw new AppError(
        "JWT token expired!",
        401,
        "TokenExpiredError"
      );
    if (error instanceof jwt.JsonWebTokenError)
      throw new AppError(
        "JWT token required!",
        401,
        "JsonWebTokenError"
      );

    throw error
  }
}