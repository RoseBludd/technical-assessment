import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Metric } from "@/lib/definitions";
import { format } from "date-fns";

export default function DataGrid({ data }: { data: Metric[] }) {
  return (
    <div className="p-4 border border-muted max-h-[500px] overflow-y-auto min-w-[300px]">
      <Table>
        <TableCaption>A list of your recent metrics.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Datetime</TableHead>
            <TableHead className="text-right">Value</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map(({ timestamp, value }, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium">
                {format(new Date(timestamp), "Pp")}
              </TableCell>
              <TableCell className="text-right">{value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
