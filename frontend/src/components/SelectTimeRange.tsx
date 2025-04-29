"use client";

import { TimeRange } from "@/lib/definitions";
import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export default function SelectTimeRange({
  defaultValue = "day",
}: {
  defaultValue: TimeRange;
}) {
  const router = useRouter();
  const handleTimeRangeChange = async (value: TimeRange) => {
    router.replace(`?timeRange=${value}`, { scroll: false });
  };
  return (
    <div>
      <Select onValueChange={handleTimeRangeChange} defaultValue={defaultValue}>
        <SelectTrigger
          className="w-[160px] sm:ml-auto"
          aria-label="Select a value"
        >
          <SelectValue placeholder="Day" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="hour">Hour</SelectItem>
          <SelectItem value="day">Day</SelectItem>
          <SelectItem value="week">Week</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
