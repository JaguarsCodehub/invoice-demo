import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { invoices } from "@/data/invoices";

export function TransactionsTable() {
  // Mock data derivation for transactions
  const transactions = invoices.map(inv => ({
    id: inv.id,
    invoice: inv.invoiceNumber,
    customer: inv.customerName,
    amount: inv.amount,
    gst: inv.amount * 0.18, // Mock 18%
    tds: inv.amount * 0.1,  // Mock 10%
    status: inv.status,
    date: inv.date
  }));

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Date</TableHead>
          <TableHead className="text-right">Amount</TableHead>
          <TableHead className="text-right">GST (18%)</TableHead>
          <TableHead className="text-right">TDS (10%)</TableHead>
          <TableHead className="text-center">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((tx) => (
          <TableRow key={tx.id}>
            <TableCell className="font-medium">{tx.invoice}</TableCell>
            <TableCell>{tx.customer}</TableCell>
            <TableCell>{tx.date}</TableCell>
            <TableCell className="text-right">₹{tx.amount.toLocaleString()}</TableCell>
            <TableCell className="text-right">₹{tx.gst.toLocaleString()}</TableCell>
            <TableCell className="text-right text-red-500">-₹{tx.tds.toLocaleString()}</TableCell>
            <TableCell className="text-center">
                <Badge variant={tx.status === 'Paid' ? 'success' : 'secondary'}>{tx.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
