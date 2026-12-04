// src/app/api/admin/[...all]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/api-config";

export const dynamic = "force-dynamic";

/**
 * First-party authenticated proxy for Admin CMS API requests (/api/admin/*).
 *
 * Ensures browser requests transmit first-party HttpOnly Better Auth session
 * cookies on the same origin and forwards them server-to-server to the backend.
 * Note: /api/admin/uploads/images is handled by its more specific route handler.
 */
async function proxyAdminRequest(req: NextRequest) {
  const backendBase = getApiBaseUrl();
  const pathname = req.nextUrl.pathname;
  const search = req.nextUrl.search;
  const targetUrl = `${backendBase}${pathname}${search}`;

  const forwardHeaders = new Headers();

  req.headers.forEach((value, key) => {
    const lowerKey = key.toLowerCase();
    if (lowerKey !== "host" && lowerKey !== "content-length") {
      forwardHeaders.set(key, value);
    }
  });

  const origin = req.headers.get("origin") || req.nextUrl.origin;
  if (origin) {
    forwardHeaders.set("origin", origin);
  }

  const init: RequestInit = {
    method: req.method,
    headers: forwardHeaders,
    redirect: "manual",
  };

  if (req.method !== "GET" && req.method !== "HEAD" && req.method !== "OPTIONS") {
    try {
      init.body = await req.arrayBuffer();
    } catch {
      // Empty or unreadable body
    }
  }

  let backendRes: Response;
  try {
    backendRes = await fetch(targetUrl, init);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[Admin Proxy] Failed to reach backend:", message);
    return NextResponse.json(
      { success: false, message: "Admin API service temporarily unreachable" },
      { status: 502 }
    );
  }

  const STRIP_RESPONSE_HEADERS = new Set([
    "content-encoding",
    "content-length",
    "transfer-encoding",
    "connection",
    "keep-alive",
    "set-cookie",
  ]);

  const responseHeaders = new Headers();
  backendRes.headers.forEach((value, key) => {
    if (!STRIP_RESPONSE_HEADERS.has(key.toLowerCase())) {
      responseHeaders.set(key, value);
    }
  });

  const isNoContent =
    backendRes.status === 204 ||
    backendRes.status === 205 ||
    backendRes.status === 304;

  const responseBody = isNoContent ? null : await backendRes.arrayBuffer();

  return new NextResponse(responseBody, {
    status: backendRes.status,
    statusText: backendRes.statusText,
    headers: responseHeaders,
  });
}

export async function GET(req: NextRequest) {
  return proxyAdminRequest(req);
}

export async function POST(req: NextRequest) {
  return proxyAdminRequest(req);
}

export async function PUT(req: NextRequest) {
  return proxyAdminRequest(req);
}

export async function PATCH(req: NextRequest) {
  return proxyAdminRequest(req);
}

export async function DELETE(req: NextRequest) {
  return proxyAdminRequest(req);
}

export async function OPTIONS(req: NextRequest) {
  return proxyAdminRequest(req);
}
