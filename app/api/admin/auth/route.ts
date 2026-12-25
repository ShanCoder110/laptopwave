import { NextResponse } from "next/server";
import { isAdmin, passwordMatches, sessionAge, sessionName, signSession } from "../../../../lib/admin-auth";
import { bodyObject, respond } from "../../../../lib/api";

export async function GET() {
  return Response.json({ authenticated: await isAdmin() }, { headers: { "Cache-Control": "no-store" } });
}

export function POST(request: Request) {
  return respond(async () => {
    const { password } = await bodyObject(request);
    const configured = process.env.SHAN_ADMIN_PASSWORD;
    if (!configured) return Response.json({ error: "Set SHAN_ADMIN_PASSWORD to enable admin login." }, { status: 503 });
    if (typeof password !== "string" || !passwordMatches(password, configured)) {
      return Response.json({ error: "Incorrect admin password." }, { status: 401 });
    }
    const response = NextResponse.json({ authenticated: true });
    response.cookies.set(sessionName, signSession(configured), {
      httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: sessionAge,
    });
    return response;
  });
}

export function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.delete(sessionName);
  return response;
}
