import Link from "next/link";
import { getAllNextActionsWithContext } from "@/lib/data/nextActions";
import { addStandaloneNextActionAction, toggleNextActionFromNotesAction } from "./actions";
import { cardClass, linkClass, inputClass, buttonSecondaryClass } from "@/lib/styles";

export default async function NotesPage() {
  const nextActions = await getAllNextActionsWithContext();

  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-medium mb-6">Next Actions</h1>

      <form action={addStandaloneNextActionAction} className="flex gap-2 mb-6">
        <input name="description" placeholder="New next action (not tied to a visit)" required className={inputClass} />
        <input name="dueDate" type="date" className={`${inputClass} w-40`} />
        <button type="submit" className={buttonSecondaryClass}>
          Add
        </button>
      </form>

      {nextActions.length === 0 ? (
        <p className="text-gray-600">No next actions yet.</p>
      ) : (
        <ul className="grid gap-2">
          {nextActions.map((item) => (
            <li key={item.id} className={`${cardClass} flex items-center gap-3`}>
              <form action={toggleNextActionFromNotesAction.bind(null, item.id)}>
                <button
                  type="submit"
                  aria-label="Toggle complete"
                  className={`h-5 w-5 rounded border flex items-center justify-center text-xs shrink-0 ${
                    item.completed ? "bg-gray-900 text-white" : "bg-white"
                  }`}
                >
                  {item.completed ? "✓" : ""}
                </button>
              </form>
              <div className="flex-1">
                <div className={item.completed ? "line-through text-gray-400" : ""}>
                  {item.description}
                </div>
                <div className="text-xs text-gray-500">
                  {item.appointmentDate && (
                    <>
                      {item.doctorName} — {new Date(item.appointmentDate).toLocaleDateString()}
                      {item.dueDate && " · "}
                    </>
                  )}
                  {item.dueDate && <>due {new Date(item.dueDate).toLocaleDateString()}</>}
                </div>
              </div>
              {item.appointmentId && (
                <Link href={`/appointments/${item.appointmentId}`} className={linkClass}>
                  View
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
