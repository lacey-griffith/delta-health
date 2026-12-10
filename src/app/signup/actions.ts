"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireString } from "@/lib/validation";

export async function signUpAction(formData: FormData) {
  const email = requireString(formData.get("email"), "Email");
  // Passwords aren't trimmed - leading/trailing spaces are part of the value.
  const passwordRaw = formData.get("password");
  const password = typeof passwordRaw === "string" ? passwordRaw : "";
  if (!password) throw new Error("Password is required.");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({ email, password });

  if (error) {
    redirect(`/signup?error=${encodeURIComponent(error.message)}`);
  }

  // If email confirmation is off in Supabase, signUp already returns a
  // session and the user is signed in immediately - no extra step needed.
  if (data.session) {
    redirect("/");
  }

  redirect("/signup?checkEmail=1");
}
