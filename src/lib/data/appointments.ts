import { requireUserClient } from "@/lib/supabase/requireUser";
import type { Database } from "@/lib/supabase/database.types";
import type { Appointment, NextAction } from "@/types";

type AppointmentRow = Database["public"]["Tables"]["appointments"]["Row"];
type NextActionRow = Database["public"]["Tables"]["next_actions"]["Row"];

function rowToNextAction(row: NextActionRow): NextAction {
  return {
    id: row.id,
    description: row.description,
    dueDate: row.due_date ?? undefined,
    completed: row.completed,
  };
}

function rowToAppointment(row: AppointmentRow, nextActionItems: NextAction[]): Appointment {
  return {
    id: row.id,
    doctorId: row.doctor_id,
    date: row.date,
    reasonForVisit: row.reason_for_visit,
    whatHappened: row.what_happened ?? undefined,
    nextActionItems,
    status: row.status as Appointment["status"],
    rescheduledFromId: row.rescheduled_from_id ?? undefined,
    linkedVaAppointmentId: row.linked_va_appointment_id ?? undefined,
  };
}

export async function getAppointments(): Promise<Appointment[]> {
  const { supabase } = await requireUserClient();
  const [{ data: appts, error: apptsError }, { data: actions, error: actionsError }] = await Promise.all([
    supabase.from("appointments").select("*").order("date", { ascending: false }),
    supabase.from("next_actions").select("*"),
  ]);
  if (apptsError) throw new Error(apptsError.message);
  if (actionsError) throw new Error(actionsError.message);

  const actionsByAppointment = new Map<string, NextAction[]>();
  for (const row of actions) {
    if (!row.appointment_id) continue; // standalone actions aren't attached to any appointment
    const list = actionsByAppointment.get(row.appointment_id) ?? [];
    list.push(rowToNextAction(row));
    actionsByAppointment.set(row.appointment_id, list);
  }

  return appts.map((row) => rowToAppointment(row, actionsByAppointment.get(row.id) ?? []));
}

export async function getAppointment(id: string): Promise<Appointment | undefined> {
  const { supabase } = await requireUserClient();
  const { data: row, error } = await supabase.from("appointments").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  if (!row) return undefined;

  const { data: actions, error: actionsError } = await supabase
    .from("next_actions")
    .select("*")
    .eq("appointment_id", id)
    .order("due_date", { ascending: true, nullsFirst: false });
  if (actionsError) throw new Error(actionsError.message);

  return rowToAppointment(row, actions.map(rowToNextAction));
}

type AppointmentInput = Omit<Appointment, "id" | "nextActionItems">;

export async function createAppointment(data: AppointmentInput): Promise<Appointment> {
  const { supabase, userId } = await requireUserClient();
  const { data: row, error } = await supabase
    .from("appointments")
    .insert({
      user_id: userId,
      doctor_id: data.doctorId,
      date: data.date,
      reason_for_visit: data.reasonForVisit,
      what_happened: data.whatHappened ?? null,
      status: data.status,
      rescheduled_from_id: data.rescheduledFromId ?? null,
      linked_va_appointment_id: data.linkedVaAppointmentId ?? null,
    })
    .select("*")
    .single();
  if (error) throw new Error(error.message);
  return rowToAppointment(row, []);
}

export async function updateAppointment(
  id: string,
  data: Pick<AppointmentInput, "doctorId" | "date" | "reasonForVisit" | "whatHappened" | "status">
): Promise<void> {
  const { supabase } = await requireUserClient();
  const { error } = await supabase
    .from("appointments")
    .update({
      doctor_id: data.doctorId,
      date: data.date,
      reason_for_visit: data.reasonForVisit,
      what_happened: data.whatHappened ?? null,
      status: data.status,
    })
    .eq("id", id);
  if (error) throw new Error(error.message);
}

export async function findRescheduledAppointment(originalId: string): Promise<Appointment | undefined> {
  const { supabase } = await requireUserClient();
  const { data: row, error } = await supabase
    .from("appointments")
    .select("id")
    .eq("rescheduled_from_id", originalId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!row) return undefined;
  return getAppointment(row.id);
}

export async function rescheduleAppointment(originalId: string, newDate: string): Promise<Appointment> {
  const { supabase } = await requireUserClient();
  const { data: row, error } = await supabase.rpc("reschedule_appointment", {
    original_id: originalId,
    new_date: newDate,
  });
  if (error) throw new Error(error.message);
  return rowToAppointment(row, []);
}
