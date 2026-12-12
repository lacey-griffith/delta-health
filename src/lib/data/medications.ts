import { requireUserClient } from "@/lib/supabase/requireUser";
import type { Database } from "@/lib/supabase/database.types";
import type { Medication } from "@/types";

type MedicationRow = Database["public"]["Tables"]["medications"]["Row"];

function rowToMedication(row: MedicationRow): Medication {
  return {
    id: row.id,
    name: row.name,
    dosage: row.dosage,
    frequency: row.frequency,
    prescribingDoctorId: row.prescribing_doctor_id,
    prescribedAtAppointmentId: row.prescribed_at_appointment_id ?? undefined,
    startDate: row.start_date,
    endDate: row.end_date ?? undefined,
    active: row.active,
    notes: row.notes ?? undefined,
  };
}

export async function getMedications(): Promise<Medication[]> {
  const { supabase } = await requireUserClient();
  const { data, error } = await supabase
    .from("medications")
    .select("*")
    .order("active", { ascending: false })
    .order("name", { ascending: true });
  if (error) throw new Error(error.message);
  return data.map(rowToMedication);
}

export async function getMedication(id: string): Promise<Medication | undefined> {
  const { supabase } = await requireUserClient();
  const { data, error } = await supabase.from("medications").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data ? rowToMedication(data) : undefined;
}

export async function createMedication(data: Omit<Medication, "id">): Promise<Medication> {
  const { supabase, userId } = await requireUserClient();
  const { data: row, error } = await supabase
    .from("medications")
    .insert({
      user_id: userId,
      name: data.name,
      dosage: data.dosage,
      frequency: data.frequency,
      prescribing_doctor_id: data.prescribingDoctorId,
      prescribed_at_appointment_id: data.prescribedAtAppointmentId ?? null,
      start_date: data.startDate,
      end_date: data.endDate ?? null,
      active: data.active,
      notes: data.notes ?? null,
    })
    .select("*")
    .single();
  if (error) throw new Error(error.message);
  return rowToMedication(row);
}

export async function updateMedication(id: string, data: Omit<Medication, "id">): Promise<void> {
  const { supabase } = await requireUserClient();
  const { error } = await supabase
    .from("medications")
    .update({
      name: data.name,
      dosage: data.dosage,
      frequency: data.frequency,
      prescribing_doctor_id: data.prescribingDoctorId,
      prescribed_at_appointment_id: data.prescribedAtAppointmentId ?? null,
      start_date: data.startDate,
      end_date: data.endDate ?? null,
      active: data.active,
      notes: data.notes ?? null,
    })
    .eq("id", id);
  if (error) throw new Error(error.message);
}

export async function toggleMedicationActive(id: string): Promise<void> {
  const { supabase } = await requireUserClient();
  const { error } = await supabase.rpc("toggle_medication_active", { medication_id: id });
  if (error) throw new Error(error.message);
}

export async function getMedicationsForAppointment(appointmentId: string): Promise<Medication[]> {
  const { supabase } = await requireUserClient();
  const { data, error } = await supabase
    .from("medications")
    .select("*")
    .eq("prescribed_at_appointment_id", appointmentId)
    .order("name", { ascending: true });
  if (error) throw new Error(error.message);
  return data.map(rowToMedication);
}
