import type { Appointment, Doctor } from "@/types";

// Shared "doctor — date — reason" label builder for appointment dropdowns.
export function buildAppointmentOptions(
  appointments: Appointment[],
  doctors: Doctor[]
): { id: string; label: string }[] {
  const doctorNameById = new Map(doctors.map((d) => [d.id, d.name]));
  return appointments.map((a) => ({
    id: a.id,
    label: `${doctorNameById.get(a.doctorId) ?? "Unknown doctor"} — ${new Date(
      a.date
    ).toLocaleDateString()} — ${a.reasonForVisit}`,
  }));
}
