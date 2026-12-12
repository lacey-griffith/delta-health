"use server";

import { revalidatePath } from "next/cache";
import { disconnectVa } from "@/lib/data/vaConnection";

export async function disconnectVaAction() {
  await disconnectVa();
  revalidatePath("/settings");
}
