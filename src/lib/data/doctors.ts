import { requireUserClient } from "@/lib/supabase/requireUser";
import type { Database } from "@/lib/supabase/database.types";
import type { Doctor } from "@/types";

type DoctorRow = Database["public"]["Tables"]["doctors"]["Row"];

function rowToDoctor(row: DoctorRow): Doctor {
  return {
    id: row.id,
    name: row.name,
    specialty: row.specialty,
    facility: row.facility,
    isVA: row.is_va,
    phone: row.phone ?? undefined,
    email: row.email ?? undefined,
    address: row.address ?? undefined,
    notes: row.notes ?? undefined,
  };
}

export async function getDoctors(): Promise<Doctor[]> {
  const { supabase } = await requireUserClient();
  const { data, error } = await supabase.from("doctors").select("*").order("name", { ascending: true });
  if (error) throw new Error(error.message);
  return data.map(rowToDoctor);
}

export async function getDoctor(id: string): Promise<Doctor | undefined> {
  const { supabase } = await requireUserClient();
  const { data, error } = await supabase.from("doctors").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data ? rowToDoctor(data) : undefined;
}

export async function createDoctor(doctor: Omit<Doctor, "id">): Promise<Doctor> {
  const { supabase, userId } = await requireUserClient();
  const { data, error } = await supabase
    .from("doctors")
    .insert({
      user_id: userId,
      name: doctor.name,
      specialty: doctor.specialty,
      facility: doctor.facility,
      is_va: doctor.isVA,
      phone: doctor.phone ?? null,
      email: doctor.email ?? null,
      address: doctor.address ?? null,
      notes: doctor.notes ?? null,
    })
    .select("*")
    .single();
  if (error) throw new Error(error.message);
  return rowToDoctor(data);
}

export async function updateDoctor(id: string, doctor: Omit<Doctor, "id">): Promise<void> {
  const { supabase } = await requireUserClient();
  const { error } = await supabase
    .from("doctors")
    .update({
      name: doctor.name,
      specialty: doctor.specialty,
      facility: doctor.facility,
      is_va: doctor.isVA,
      phone: doctor.phone ?? null,
      email: doctor.email ?? null,
      address: doctor.address ?? null,
      notes: doctor.notes ?? null,
    })
    .eq("id", id);
  if (error) throw new Error(error.message);
}

export async function deleteDoctor(id: string): Promise<void> {
  const { supabase } = await requireUserClient();
  const { error } = await supabase.from("doctors").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function getDoctorReferenceCounts(
  id: string
): Promise<{ appointments: number; medications: number }> {
  const { supabase } = await requireUserClient();
  const [appointments, medications] = await Promise.all([
    supabase.from("appointments").select("id", { count: "exact", head: true }).eq("doctor_id", id),
    supabase.from("medications").select("id", { count: "exact", head: true }).eq("prescribing_doctor_id", id),
  ]);
  if (appointments.error) throw new Error(appointments.error.message);
  if (medications.error) throw new Error(medications.error.message);
  return { appointments: appointments.count ?? 0, medications: medications.count ?? 0 };
}
