"use server";

import { revalidatePath } from "next/cache";
import { toggleNextActionComplete } from "@/lib/data/nextActions";

export async function toggleNextActionFromNotesAction(actionId: string) {
  await toggleNextActionComplete(actionId);
  revalidatePath("/notes");
  revalidatePath("/");
}
