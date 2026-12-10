import { createClient } from "./server";

// Every data-layer function needs the current user's id to scope writes,
// and relies on this throwing rather than silently querying as no one.
export async function requireUserClient() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Not authenticated.");
  }

  return { supabase, userId: user.id };
}
