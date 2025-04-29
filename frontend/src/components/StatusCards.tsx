import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { StatusUpdate } from "../../api/mock-data";
import { ScrollArea } from "./ui/scroll-area";

export default function StatusCards({ status }: { status: StatusUpdate[] }) {
  return (
    <ScrollArea
      data-testid="status-cards-container"
      className="flex lg:max-w-[250px] flex-col sm:flex-row lg:flex-col h-auto w-full"
    >
      {status.map((update) => (
        <div
          key={update.id}
          data-testid="status-card"
          className="flex flex-col border border-muted p-4 h-auto lg:h-full w-full"
        >
          <h3
            data-testid="status-text"
            className={cn(
              "font-bold uppercase",
              update.status === "healthy" && "text-green-500",
              update.status === "error" && "text-red-500",
              update.status === "warning" && "text-orange-500"
            )}
          >
            {update.status}
          </h3>
          <p data-testid="status-message" className="flex-grow">
            {update.message}
          </p>
          <p
            data-testid="status-timestamp"
            className="text-muted-foreground text-xs"
          >
            {formatDistanceToNow(new Date(update.timestamp), {
              addSuffix: true,
            })}
          </p>
        </div>
      ))}
    </ScrollArea>
  );
}
