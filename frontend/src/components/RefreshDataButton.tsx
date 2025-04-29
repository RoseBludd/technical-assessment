"use client";

import { cn } from "@/lib/utils";
import { RefreshCcw } from "lucide-react";
import { useFormStatus } from "react-dom";
import { Button } from "./ui/button";

export default function RefreshDataButton({
  action,
}: {
  action: (data: FormData) => void;
}) {
  return (
    <form action={action}>
      <SubmitButton>Refresh data</SubmitButton>
    </form>
  );
}

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      <RefreshCcw className={cn("mr-2 h-4 w-4", pending && "animate-spin")} />
      {children}
    </Button>
  );
}
