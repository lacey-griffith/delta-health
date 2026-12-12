import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { createClient } from "@/lib/supabase/server";
import { signOutAction } from "@/app/login/actions";

export const metadata: Metadata = {
  title: "Delta Health",
  description: "Organize and track your VA and community care in one place.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {user && (
          <div className="flex items-center justify-end gap-3 px-8 py-3 text-sm text-gray-500 border-b">
            <Link href="/settings" className="hover:text-gray-900">
              Settings
            </Link>
            <span>{user.email}</span>
            <form action={signOutAction}>
              <button type="submit" className="underline hover:text-gray-900">
                Sign out
              </button>
            </form>
          </div>
        )}
        {children}
      </body>
    </html>
  );
}
