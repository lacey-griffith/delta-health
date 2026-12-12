import { NextResponse, type NextRequest } from "next/server";
import { saveVaConnection } from "@/lib/data/vaConnection";

// CONFIRM AGAINST REAL SANDBOX DOCS once credentials exist - same caveat as
// src/app/settings/va/start/route.ts.
const VA_TOKEN_URL = "https://sandbox-api.va.gov/oauth2/token";

interface VaTokenResponse {
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
  scope?: string;
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const expectedState = request.cookies.get("va_oauth_state")?.value;

  if (!code || !state || !expectedState || state !== expectedState) {
    return NextResponse.redirect(new URL("/settings?error=va-auth-failed", request.url));
  }

  const clientId = process.env.VA_CLIENT_ID;
  const clientSecret = process.env.VA_CLIENT_SECRET;
  const redirectUri = process.env.VA_REDIRECT_URI;

  if (!clientId || !clientSecret || !redirectUri) {
    return NextResponse.redirect(new URL("/settings?error=va-not-configured", request.url));
  }

  const tokenResponse = await fetch(VA_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });

  if (!tokenResponse.ok) {
    return NextResponse.redirect(new URL("/settings?error=va-token-exchange-failed", request.url));
  }

  const tokens = (await tokenResponse.json()) as VaTokenResponse;
  await saveVaConnection({
    accessToken: tokens.access_token,
    refreshToken: tokens.refresh_token,
    expiresAt: tokens.expires_in ? new Date(Date.now() + tokens.expires_in * 1000).toISOString() : undefined,
    scope: tokens.scope,
  });

  const response = NextResponse.redirect(new URL("/settings", request.url));
  response.cookies.delete("va_oauth_state");
  return response;
}
