import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "./env";

const JWT_SECRET = env.appSecret || "redpoint-local-auth-secret-key-2026";

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function signLocalToken(payload: {
  operatorId: number;
  email: string;
  role: string;
}): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyLocalToken(
  token: string
): { operatorId: number; email: string; role: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as {
      operatorId: number;
      email: string;
      role: string;
    };
  } catch {
    return null;
  }
}
