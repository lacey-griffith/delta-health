import Link from "next/link";
import { signUpAction } from "./actions";
import { inputClass, labelClass, buttonClass, linkClass } from "@/lib/styles";

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; checkEmail?: string }>;
}) {
  const { error, checkEmail } = await searchParams;

  if (checkEmail) {
    return (
      <main className="min-h-screen p-8 max-w-sm mx-auto flex flex-col justify-center">
        <h1 className="text-2xl font-medium mb-2">Check your email</h1>
        <p className="text-gray-600 mb-6">
          We sent a confirmation link. Click it, then come back and log in.
        </p>
        <Link href="/login" className={linkClass}>
          Go to login
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-8 max-w-sm mx-auto flex flex-col justify-center">
      <h1 className="text-2xl font-medium mb-6">Create your account</h1>

      {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

      <form action={signUpAction} className="grid gap-4">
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
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={6}
            className={inputClass}
          />
        </div>
        <button type="submit" className={buttonClass}>
          Sign up
        </button>
      </form>

      <p className="text-sm text-gray-500 mt-6">
        Already have an account?{" "}
        <Link href="/login" className="underline">
          Log in
        </Link>
      </p>
    </main>
  );
}
