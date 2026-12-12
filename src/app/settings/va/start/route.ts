import { NextResponse, type NextRequest } from "next/server";

// CONFIRM AGAINST REAL SANDBOX DOCS: VA Lighthouse APIs each have their own
// OAuth gateway, scoped per API (not one shared authorize URL) - this host
// is the general sandbox pattern, not confirmed for the specific API(s)
// this app will request (e.g. Patient Health / appointments). Re-check
// against developer.va.gov once sandbox credentials exist.
const VA_AUTHORIZE_URL = "https://sandbox-api.va.gov/oauth2/authorization";
const VA_SCOPES = "launch/patient patient/Appointment.read offline_access";

// Route Handler, not a server action: this has to be a plain GET redirect to
// VA's authorize endpoint, the same justified exception as the Supabase auth
// callback.
export async function GET(request: NextRequest) {
  const clientId = process.env.VA_CLIENT_ID;
  const redirectUri = process.env.VA_REDIRECT_URI;

  if (!clientId || !redirectUri) {
    return NextResponse.redirect(new URL("/settings?error=va-not-configured", request.url));
  }

  const state = crypto.randomUUID();
  const authorizeUrl = new URL(VA_AUTHORIZE_URL);
  authorizeUrl.searchParams.set("client_id", clientId);
  authorizeUrl.searchParams.set("redirect_uri", redirectUri);
  authorizeUrl.searchParams.set("response_type", "code");
  authorizeUrl.searchParams.set("scope", VA_SCOPES);
  authorizeUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(authorizeUrl);
  response.cookies.set("va_oauth_state", state, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 600,
  });
  return response;
}
