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
    <Select onValueChange={handleTimeRangeChange} defaultValue={defaultValue}>
      <SelectTrigger
        className="w-full md:w-[160px] rounded-none sm:ml-auto"
        aria-label="Select a value"
      >
        <SelectValue placeholder="Day" />
      </SelectTrigger>
      <SelectContent className="rounded-none">
        <SelectItem value="hour" className="rounded-none">
          Hour
        </SelectItem>
        <SelectItem value="day" className="rounded-none">
          Day
        </SelectItem>
        <SelectItem value="week" className="rounded-none">
          Week
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
