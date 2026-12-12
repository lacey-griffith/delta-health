import { requireUserClient } from "@/lib/supabase/requireUser";
import type { NextAction } from "@/types";

export interface NextActionWithContext extends NextAction {
  appointmentId?: string;
  doctorName?: string;
  appointmentDate?: string;
}

interface NextActionContextRow {
  id: string;
  description: string;
  due_date: string | null;
  completed: boolean;
  appointment_id: string | null;
  appointments: { date: string; doctors: { name: string } | null } | null;
}

export async function addNextAction(
  appointmentId: string | null,
  description: string,
  dueDate?: string
): Promise<NextAction> {
  const { supabase, userId } = await requireUserClient();
  const { data, error } = await supabase
    .from("next_actions")
    .insert({ user_id: userId, appointment_id: appointmentId, description, due_date: dueDate ?? null })
    .select("*")
    .single();
  if (error) throw new Error(error.message);
  return { id: data.id, description: data.description, dueDate: data.due_date ?? undefined, completed: data.completed };
}

export async function toggleNextActionComplete(id: string): Promise<void> {
  const { supabase } = await requireUserClient();
  const { error } = await supabase.rpc("toggle_next_action", { action_id: id });
  if (error) throw new Error(error.message);
}

export async function getAllNextActionsWithContext(): Promise<NextActionWithContext[]> {
  const { supabase } = await requireUserClient();
  const { data, error } = await supabase
    .from("next_actions")
    .select("id, description, due_date, completed, appointment_id, appointments(date, doctors(name))")
    .order("due_date", { ascending: true, nullsFirst: false });
  if (error) throw new Error(error.message);

  return (data as unknown as NextActionContextRow[]).map((row) => ({
    id: row.id,
    description: row.description,
    dueDate: row.due_date ?? undefined,
    completed: row.completed,
    appointmentId: row.appointment_id ?? undefined,
    doctorName: row.appointment_id ? row.appointments?.doctors?.name ?? "Unknown doctor" : undefined,
    appointmentDate: row.appointment_id ? row.appointments?.date ?? undefined : undefined,
  }));
}
