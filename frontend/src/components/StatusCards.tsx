import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { StatusUpdate } from "../../api/mock-data";

export default function StatusCards({ status }: { status: StatusUpdate[] }) {
  return (
    <div className="flex lg:max-w-[250px] flex-col sm:flex-row lg:flex-col h-auto w-full">
      {status.map((update) => (
        <div
          key={update.id}
          className="flex flex-col border border-muted p-4 h-auto lg:h-full w-full"
        >
          <h3
            className={cn(
              "font-bold uppercase",
              update.status === "healthy" && "text-green-500",
              update.status === "error" && "text-red-500",
              update.status === "warning" && "text-orange-500"
            )}
          >
            {update.status}
          </h3>
          <p className="flex-grow">{update.message}</p>
          <p className="text-muted-foreground text-xs">
            {formatDistanceToNow(new Date(update.timestamp), {
              addSuffix: true,
            })}
          </p>
        </div>
      ))}
    </div>
  );
}
