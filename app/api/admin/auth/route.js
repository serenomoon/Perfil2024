import { NextResponse } from "next/server";
import {
  applyAdminSessionCookie,
  clearAdminSessionCookie,
  createSessionToken,
  isAdminRequestAuthenticated,
  verifyAdminPassword,
} from "../../../../shared/server/adminAuth";

export const dynamic = "force-dynamic";

export async function GET(request) {
  return NextResponse.json({
    authenticated: isAdminRequestAuthenticated(request),
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  try {
    const isValid = verifyAdminPassword(body?.password);

    if (!isValid) {
      return NextResponse.json(
        { error: "Contraseña incorrecta." },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const response = NextResponse.json({ authenticated: true });
    return applyAdminSessionCookie(response, token);
  } catch (error) {
    if (error?.code === "MISSING_ADMIN_PASSWORD" || error?.statusCode === 503) {
      return NextResponse.json(
        { error: "Admin authentication is not configured." },
        { status: 503 }
      );
    }

    console.error("[api/admin/auth] POST failed", error);
    return NextResponse.json(
      { error: "Authentication error." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  return clearAdminSessionCookie(response);
}
