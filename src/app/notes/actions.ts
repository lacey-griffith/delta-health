"use server";

import { revalidatePath } from "next/cache";
import { addNextAction, toggleNextActionComplete } from "@/lib/data/nextActions";
import { requireString, optionalDate } from "@/lib/validation";

export async function toggleNextActionFromNotesAction(actionId: string) {
  await toggleNextActionComplete(actionId);
  revalidatePath("/notes");
  revalidatePath("/");
}

export async function addStandaloneNextActionAction(formData: FormData) {
  const description = requireString(formData.get("description"), "Description");
  const dueDate = optionalDate(formData.get("dueDate"), "Due date");
  await addNextAction(null, description, dueDate);
  revalidatePath("/notes");
  revalidatePath("/");
}
