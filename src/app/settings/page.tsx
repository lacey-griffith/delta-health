import Link from "next/link";
import { getVaConnection } from "@/lib/data/vaConnection";
import { buttonClass, buttonSecondaryClass, cardClass } from "@/lib/styles";
import { disconnectVaAction } from "./actions";

export default async function SettingsPage() {
  const connection = await getVaConnection();
  const vaConfigured = Boolean(process.env.VA_CLIENT_ID);

  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-medium mb-6">Settings</h1>

      <div className={cardClass}>
        <div className="font-medium mb-1">VA.gov</div>
        <p className="text-sm text-gray-600 mb-4">
          Connect your VA.gov account to import appointments automatically. Sandbox only for now
          - real appointment data requires VA&apos;s separate production approval.
        </p>

        {connection ? (
          <>
            <p className="text-sm text-gray-700 mb-3">
              Connected {new Date(connection.connectedAt).toLocaleDateString()}.
            </p>
            <div className="flex gap-3">
              <button className={buttonSecondaryClass} disabled title="Not yet implemented - pending VA sandbox API docs">
                Import appointments
              </button>
              <form action={disconnectVaAction}>
                <button type="submit" className={buttonSecondaryClass}>
                  Disconnect
                </button>
              </form>
            </div>
          </>
        ) : vaConfigured ? (
          <Link href="/settings/va/start" className={buttonClass}>
            Connect VA.gov
          </Link>
        ) : (
          <p className="text-sm text-gray-500">VA sandbox not configured yet.</p>
        )}
      </div>
    </main>
  );
}
