import Link from "next/link";
import { logInAction } from "./actions";
import { inputClass, labelClass, buttonClass } from "@/lib/styles";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="min-h-screen p-8 max-w-sm mx-auto flex flex-col justify-center">
      <h1 className="text-2xl font-medium mb-6">Log in</h1>

      {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

      <form action={logInAction} className="grid gap-4">
        <div>
          <label className={labelClass} htmlFor="email">
            Email
          </label>
          <input id="email" name="email" type="email" required autoFocus className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="password">
            Password
          </label>
          <input id="password" name="password" type="password" required className={inputClass} />
        </div>
        <button type="submit" className={buttonClass}>
          Log in
        </button>
      </form>

      <p className="text-sm text-gray-500 mt-6">
        No account yet?{" "}
        <Link href="/signup" className="underline">
          Sign up
        </Link>
      </p>
    </main>
  );
}
