
import { NextRequest, NextResponse } from "next/server";
import {
  createHmac,
  timingSafeEqual,
} from "node:crypto";

const COOKIE_NAME = "slingverse_video_admin";

function createSignature(value: string) {
  const secret = process.env.VIDEO_ADMIN_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("VIDEO_ADMIN_SECRET must contain at least 32 characters.");
  }

  return createHmac("sha256", secret)
    .update(value)
    .digest("hex");
}

function safeCompare(a: string, b: string) {
  const first = Buffer.from(a);
  const second = Buffer.from(b);

  return (
    first.length === second.length &&
    timingSafeEqual(first, second)
  );
}

export function isVideoAdminAuthenticated(
  request: NextRequest
) {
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

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    const adminEmail = process.env.VIDEO_ADMIN_EMAIL;
    const adminPassword = process.env.VIDEO_ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      return NextResponse.json(
        { error: "Admin credentials are not configured." },
        { status: 500 }
      );
    }

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !safeCompare(email.trim().toLowerCase(), adminEmail.toLowerCase()) ||
      !safeCompare(password, adminPassword)
    ) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const payload = Buffer.from(
      JSON.stringify({
        email: adminEmail,
        exp: Date.now() + 2 * 60 * 60 * 1000,
      })
    ).toString("base64url");

    const signature = createSignature(payload);

    const response = NextResponse.json({
      success: true,
      message: "Authentication successful.",
    });

    response.cookies.set(
      COOKIE_NAME,
      `${payload}.${signature}`,
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 2 * 60 * 60,
      }
    );

    return response;
  } catch {
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({
    success: true,
    message: "Logged out successfully.",
  });

  response.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });

  return response;
}
