import { cn } from "../lib/utils/cn";

export default function Loading({ className }: { className?: string }) {
  return (
    <div
      className={cn("h-8 w-8 border-b-2 rounded-full animate-spin", className)}
    />
  );
}
