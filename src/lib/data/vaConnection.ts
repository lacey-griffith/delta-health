import { requireUserClient } from "@/lib/supabase/requireUser";

export interface VaConnection {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: string;
  scope?: string;
  connectedAt: string;
}

export async function getVaConnection(): Promise<VaConnection | undefined> {
  const { supabase, userId } = await requireUserClient();
  const { data, error } = await supabase
    .from("va_connections")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return undefined;
  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token ?? undefined,
    expiresAt: data.expires_at ?? undefined,
    scope: data.scope ?? undefined,
    connectedAt: data.connected_at,
  };
}

export async function saveVaConnection(connection: {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: string;
  scope?: string;
}): Promise<void> {
  const { supabase, userId } = await requireUserClient();
  const { error } = await supabase.from("va_connections").upsert({
    user_id: userId,
    access_token: connection.accessToken,
    refresh_token: connection.refreshToken ?? null,
    expires_at: connection.expiresAt ?? null,
    scope: connection.scope ?? null,
  });
  if (error) throw new Error(error.message);
}

export async function disconnectVa(): Promise<void> {
  const { supabase, userId } = await requireUserClient();
  const { error } = await supabase.from("va_connections").delete().eq("user_id", userId);
  if (error) throw new Error(error.message);
}

// Real implementation is blocked on the actual VA Lighthouse sandbox API
// shape (endpoint paths, response format) - not guessable without the docs.
export async function importAppointmentsFromVA(): Promise<never> {
  throw new Error(
    "Not yet implemented - pending VA sandbox API docs. Connect an account first, then this will map VA appointments into linkedVaAppointmentId."
  );
}
