import type { TokenPayload } from "../../types/auth.types.js";
import jwt, { SignOptions } from "jsonwebtoken";

const issuer = "node-app";
const audience = "node-app-client";
const ACCESS_EXPIRY = process.env.JWT_ACCESS_EXPIRY! ?? "1m";
const REFRESH_EXPIRY = process.env.JWT_REFRESH_EXPIRY! ?? "1d";
const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET! ?? "JWT_ACCESS_SECRET";
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET! ?? "JWT_REFRESH_SECRET";


export function generateTokens(
  user: TokenPayload
): { accessToken: string, refreshToken: string } {
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  return { accessToken, refreshToken }
}
export function generateAccessToken(
  user: TokenPayload
): string {
  return jwt.sign(
    { user: user.id, role: user.role, type: "access" },
    ACCESS_SECRET,
    { expiresIn: ACCESS_EXPIRY as SignOptions["expiresIn"], issuer, audience },
  );
}

export function generateRefreshToken(
  user: TokenPayload
): string {
  return jwt.sign(
    { user: user.id, role: user.role, type: "access" },
    REFRESH_SECRET,
    { expiresIn: REFRESH_EXPIRY as SignOptions["expiresIn"], issuer, audience },
  );
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, ACCESS_SECRET, { issuer, audience }) as TokenPayload;
}

export function verifyRefreshToken(token: string): TokenPayload {
  return jwt.verify(token, REFRESH_SECRET, { issuer, audience }) as TokenPayload;
}