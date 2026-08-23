import { randomBytes, scrypt } from "node:crypto";

export function generateId(): string {
  return randomBytes(12).toString("hex");
};

export function hashPassword(password: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const salt = randomBytes(16).toString("hex");

    scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) return reject(err);
      const hash = derivedKey.toString("hex");

      resolve(`${salt}:${hash}`);
    });
  });
};

export function verifyPassword(password: string, salt: string, storedHash: string): Promise<boolean> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) return reject(err);
      const hash = derivedKey.toString("hex");

      resolve(hash === storedHash);
    });
  });
}