"use server";

import { revalidateTag } from "next/cache";

export async function refreshData() {
  revalidateTag("metrics");
  revalidateTag("status");
}
