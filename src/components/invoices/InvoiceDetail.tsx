"use client";

import { Invoice } from "@/data/invoices"; // Mock type
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Printer, Mail, Download, Edit } from "lucide-react";

export function InvoiceDetail({ id }: { id: string }) {
  // In a real app, fetch invoice by ID
  const invoice = {
    id: id,
    invoiceNumber: "INV-001",
    customerName: "Acme Corp",
    date: "2023-10-01",
    dueDate: "2023-10-15",
    status: "Paid",
    items: [
      { description: "Web Development Services", quantity: 1, rate: 1000, amount: 1000 },
      { description: "Hosting Setup", quantity: 1, rate: 250, amount: 250 },
    ],
    subtotal: 1250,
    tax: 225, // 18%
    total: 1475,
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold">Invoice {invoice.invoiceNumber}</h1>
            <Badge variant="success">{invoice.status}</Badge>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" size="sm"><Printer className="h-4 w-4 mr-2"/> Print</Button>
            <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2"/> Download</Button>
            <Button size="sm"><Edit className="h-4 w-4 mr-2"/> Edit</Button>
        </div>
      </div>

      <Card className="bg-white overflow-hidden">
        <CardContent className="p-8">
            {/* Header */}
            <div className="flex justify-between border-b pb-8">
                <div>
                    <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold mb-4">I</div>
                    <h2 className="font-bold text-lg">Invoicify Inc.</h2>
                    <p className="text-sm text-gray-500">123 Business Street</p>
                    <p className="text-sm text-gray-500">Mumbai, MH 400001</p>
                    <p className="text-sm text-gray-500">GSTIN: 27ABCDE1234F1Z5</p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-gray-500">Billed To</p>
                    <h3 className="font-bold text-lg">{invoice.customerName}</h3>
                    <p className="text-sm text-gray-500">456 Client Road</p>
                    <p className="text-sm text-gray-500">Pune, MH 411001</p>
                </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-8 py-6">
                <div>
                    <p className="text-sm text-gray-500">Invoice Date</p>
                    <p className="font-medium">{invoice.date}</p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-gray-500">Due Date</p>
                    <p className="font-medium">{invoice.dueDate}</p>
                </div>
            </div>

            {/* Items */}
            <Table>
                <TableHeader>
                    <TableRow className="bg-muted/50">
                        <TableHead className="text-black font-bold">Item Description</TableHead>
                        <TableHead className="text-right text-black font-bold">Qty</TableHead>
                        <TableHead className="text-right text-black font-bold">Rate</TableHead>
                        <TableHead className="text-right text-black font-bold">Amount</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {invoice.items.map((item, i) => (
                        <TableRow key={i}>
                            <TableCell>{item.description}</TableCell>
                            <TableCell className="text-right">{item.quantity}</TableCell>
                            <TableCell className="text-right">₹{item.rate}</TableCell>
                            <TableCell className="text-right">₹{item.amount}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            {/* Totals */}
            <div className="flex justify-end pt-6">
                <div className="w-1/2 space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Subtotal</span>
                        <span>₹{invoice.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">GST (18%)</span>
                        <span>₹{invoice.tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2 font-bold text-lg">
                        <span>Total</span>
                        <span>₹{invoice.total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
            
            {/* Footer */}
            <div className="mt-12 text-center text-sm text-gray-500 border-t pt-6">
                <p>Thank you for your business!</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
