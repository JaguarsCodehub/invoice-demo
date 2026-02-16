"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { customers } from "@/data/customers";

interface LineItem {
  id: number;
  description: string;
  quantity: number;
  rate: number;
  discount: number;
  tax: number;
  amount: number;
}

interface InvoicePreviewProps {
  customerId: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  items: LineItem[];
  subtotal: number;
  tax: number;
  total: number;
  customerName?: string;
}

export function InvoicePreview({
  customerId,
  invoiceNumber,
  invoiceDate,
  dueDate,
  items,
  subtotal,
  tax,
  total,
}: InvoicePreviewProps) {
  const customer = customers.find((c) => c.id === customerId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <h2 className="text-xl font-bold">Live Preview</h2>
      </div>
      <Card className="bg-white overflow-hidden border shadow-sm">
        <CardContent className="p-8">
          {/* Header */}
          <div className="flex justify-between border-b pb-8">
            <div>
              <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold mb-4">
                I
              </div>
              <h2 className="font-bold text-lg">Invoicify Inc.</h2>
              <p className="text-sm text-gray-500">123 Business Street</p>
              <p className="text-sm text-gray-500">Mumbai, MH 400001</p>
              <p className="text-sm text-gray-500">GSTIN: 27ABCDE1234F1Z5</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Billed To</p>
              <h3 className="font-bold text-lg">{customer?.name || "Select Customer"}</h3>
              <p className="text-sm text-gray-500">{customer?.email || "Email"}</p>
              <p className="text-sm text-gray-500">Client Address</p>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-8 py-6">
            <div>
              <p className="text-sm text-gray-500">Invoice Date</p>
              <p className="font-medium">{invoiceDate || "Select Date"}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Due Date</p>
              <p className="font-medium">{dueDate || "Select Date"}</p>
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
              {items.length === 0 ? (
                <TableRow>
                   <TableCell colSpan={4} className="text-center text-muted-foreground py-4">
                      No items added yet.
                   </TableCell>
                </TableRow>
              ) : (
                items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.description || "Item"}</TableCell>
                    <TableCell className="text-right">{item.quantity}</TableCell>
                    <TableCell className="text-right">₹{item.rate}</TableCell>
                    <TableCell className="text-right">₹{item.amount.toFixed(2)}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {/* Totals */}
          <div className="flex justify-end pt-6">
            <div className="w-1/2 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">GST/Tax</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t pt-2 font-bold text-lg">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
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
