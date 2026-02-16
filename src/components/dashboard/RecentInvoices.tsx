import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table"; // Need to create Table component first!
import { Badge } from "@/components/ui/badge";
import { invoices } from "@/data/invoices";
import { cn } from "@/lib/utils";

// Helper for status badge
const getStatusVariant = (status: string) => {
  switch (status) {
    case "Paid":
      return "success";
    case "Pending":
      return "warning";
    case "Overdue":
      return "destructive";
    default:
      return "secondary";
  }
};

export function RecentInvoices() {
  const recentInvoices = invoices.slice(0, 5);

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Invoice</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {recentInvoices.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
              <TableCell>{invoice.customerName}</TableCell>
              <TableCell>{invoice.date}</TableCell>
              <TableCell>
                <Badge variant={getStatusVariant(invoice.status) as any}>
                  {invoice.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                ₹{invoice.amount.toLocaleString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
