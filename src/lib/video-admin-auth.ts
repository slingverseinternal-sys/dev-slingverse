
import { NextRequest } from "next/server";
import {
  createHmac,
  timingSafeEqual,
} from "node:crypto";

const COOKIE_NAME = "slingverse_video_admin";

function createSignature(value: string): string {
  const secret = process.env.VIDEO_ADMIN_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("Invalid VIDEO_ADMIN_SECRET configuration.");
  }

  return createHmac("sha256", secret)
    .update(value)
    .digest("hex");
}

function safeCompare(a: string, b: string): boolean {
  const first = Buffer.from(a);
  const second = Buffer.from(b);

  return (
    first.length === second.length &&
    timingSafeEqual(first, second)
  );
}

export function isVideoAdminAuthenticated(
  request: NextRequest
): boolean {
  try {
    const token = request.cookies.get(COOKIE_NAME)?.value;

    if (!token) return false;

    const [payload, signature] = token.split(".");

    if (!payload || !signature) return false;

    const expectedSignature = createSignature(payload);

    if (!safeCompare(signature, expectedSignature)) {
      return false;
    }

    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString()
    );

    return (
      decoded.email === process.env.VIDEO_ADMIN_EMAIL &&
      typeof decoded.exp === "number" &&
      decoded.exp > Date.now()
    );
  } catch {
    return false;
  }
}
