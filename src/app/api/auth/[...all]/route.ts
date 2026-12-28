import { NextResponse } from "next/server";
import { toNextJsHandler } from "better-auth/next-js";
import { getAuth, isAuthConfigured } from "@/lib/auth";

function notConfigured() {
  return NextResponse.json(
    {
      success: false,
      error: {
        code: "AUTH_NOT_CONFIGURED",
        message: "Admin authentication has not been configured.",
      },
    },
    { status: 503 },
  );
}

export async function GET(request: Request) {
  if (!isAuthConfigured()) return notConfigured();
  const handler = toNextJsHandler(getAuth());
  return handler.GET(request);
}

export async function POST(request: Request) {
  if (!isAuthConfigured()) return notConfigured();
  const handler = toNextJsHandler(getAuth());
  return handler.POST(request);
}
