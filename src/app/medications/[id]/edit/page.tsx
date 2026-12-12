import { notFound } from "next/navigation";
import MedicationForm from "../../MedicationForm";
import { updateMedicationAction } from "../../actions";
import { getMedication } from "@/lib/data/medications";
import { getDoctors } from "@/lib/data/doctors";
import { getAppointments } from "@/lib/data/appointments";
import { buildAppointmentOptions } from "@/lib/appointmentOptions";

export default async function EditMedicationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const medication = await getMedication(id);
  if (!medication) notFound();

  const doctors = await getDoctors();
  const appointments = await getAppointments();
  const appointmentOptions = buildAppointmentOptions(appointments, doctors);

  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-medium mb-6">Edit medication</h1>
      <MedicationForm
        medication={medication}
        doctors={doctors}
        appointmentOptions={appointmentOptions}
        action={updateMedicationAction.bind(null, id)}
      />
    </main>
  );
}
