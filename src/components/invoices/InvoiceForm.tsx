"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Trash2, Plus, Calculator } from "lucide-react";
import { customers } from "@/data/customers";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { InvoicePreview } from "./InvoicePreview";

interface LineItem {
  id: number;
  description: string;
  quantity: number;
  rate: number;
  discount: number;
  tax: number; // Percentage
  amount: number;
}

export function InvoiceForm() {
  // Layout changed to full width for better visibility of input fields
  const [items, setItems] = useState<LineItem[]>([
    { id: 1, description: "", quantity: 1, rate: 0, discount: 0, tax: 18, amount: 0 }
  ]);
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState("");
  const [enableTDS, setEnableTDS] = useState(false);
  const [enableTCS, setEnableTCS] = useState(false);
  
  // Calculate totals
  const subtotal = items.reduce((acc, item) => acc + (item.quantity * item.rate), 0);
  const totalDiscount = items.reduce((acc, item) => acc + (item.quantity * item.rate * (item.discount / 100)), 0);
  const taxableAmount = subtotal - totalDiscount;
  const totalGST = items.reduce((acc, item) => {
    const itemTaxable = (item.quantity * item.rate) * (1 - item.discount / 100);
    return acc + (itemTaxable * (item.tax / 100));
  }, 0);
  
  const tdsAmount = enableTDS ? taxableAmount * 0.1 : 0; // 10% TDS Assumption
  const tcsAmount = enableTCS ? (taxableAmount + totalGST) * 0.01 : 0; // 1% TCS Assumption
  
  const finalTotal = taxableAmount + totalGST - tdsAmount + tcsAmount;

  const updateItem = (id: number, field: keyof LineItem, value: string | number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newItem = { ...item, [field]: value };
        // Recalculate amount
        const q = field === 'quantity' ? Number(value) : item.quantity;
        const r = field === 'rate' ? Number(value) : item.rate;
        const d = field === 'discount' ? Number(value) : item.discount;
        newItem.amount = (q * r) * (1 - d / 100);
        return newItem;
      }
      return item;
    }));
  };

  const addItem = () => {
    setItems([
      ...items,
      { id: Date.now(), description: "", quantity: 1, rate: 0, discount: 0, tax: 18, amount: 0 }
    ]);
  };

  const removeItem = (id: number) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6">
        {/* Main Form Area */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Invoice Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Customer</label>
                <select 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  value={selectedCustomerId}
                  onChange={(e) => setSelectedCustomerId(e.target.value)}
                >
                  <option value="">Select Customer</option>
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Invoice Number</label>
                <Input defaultValue="INV-001" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Invoice Date</label>
                <Input type="date" value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Due Date</label>
                <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Line Items</CardTitle>
              <Button variant="secondary" size="sm" onClick={addItem}>
                <Plus className="h-4 w-4 mr-1" /> Add Item
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[30%]">Item</TableHead>
                    <TableHead className="w-[15%]">Qty</TableHead>
                    <TableHead className="w-[15%]">Rate</TableHead>
                    <TableHead className="w-[10%]">Disc %</TableHead>
                    <TableHead className="w-[15%]">Tax %</TableHead>
                    <TableHead className="w-[10%] text-right">Amount</TableHead>
                    <TableHead className="w-[5%]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <Input 
                          placeholder="Description" 
                          value={item.description}
                          onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                        />
                      </TableCell>
                      <TableCell>
                        <Input 
                          type="number" 
                          min="1"
                          className="w-full min-w-[80px]"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))}
                        />
                      </TableCell>
                      <TableCell>
                        <Input 
                          type="number" 
                          min="0"
                          className="w-full min-w-[100px]"
                          value={item.rate}
                          onChange={(e) => updateItem(item.id, 'rate', Number(e.target.value))}
                        />
                      </TableCell>
                      <TableCell>
                        <Input 
                          type="number" 
                          min="0" max="100"
                          className="w-full min-w-[80px]"
                          value={item.discount}
                          onChange={(e) => updateItem(item.id, 'discount', Number(e.target.value))}
                        />
                      </TableCell>
                      <TableCell>
                        <select
                          className="flex h-10 w-full min-w-[80px] rounded-md border border-input bg-background px-2 py-2 text-sm"
                          value={item.tax}
                          onChange={(e) => updateItem(item.id, 'tax', Number(e.target.value))}
                        >
                          <option value="0">0%</option>
                          <option value="5">5%</option>
                          <option value="12">12%</option>
                          <option value="18">18%</option>
                          <option value="28">28%</option>
                        </select>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {item.amount.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          className="text-destructive"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Summary Section - Now Full Width / Bottom */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" /> Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col md:flex-row gap-8 justify-end">
             {/* Tax Options */}
             <div className="space-y-3 w-full md:w-1/3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      checked={enableTDS}
                      onChange={(e) => setEnableTDS(e.target.checked)}
                      className="rounded border-gray-300"
                    />
                    Apply TDS (10%)
                  </label>
                  {enableTDS && <span className="text-red-500 text-sm">-₹{tdsAmount.toFixed(2)}</span>}
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      checked={enableTCS}
                      onChange={(e) => setEnableTCS(e.target.checked)}
                      className="rounded border-gray-300"
                    />
                    Apply TCS (1%)
                  </label>
                  {enableTCS && <span className="text-sm">₹{tcsAmount.toFixed(2)}</span>}
                </div>
             </div>

             {/* Totals */}
             <div className="space-y-2 w-full md:w-1/3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Discount</span>
                  <span className="text-red-500">-₹{totalDiscount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">GST</span>
                  <span>₹{totalGST.toFixed(2)}</span>
                </div>
                <div className="border-t pt-4 flex justify-between items-center font-bold text-lg">
                  <span>Total</span>
                  <span>₹{finalTotal.toFixed(2)}</span>
                </div>
             </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-3">
          <Button variant="outline">Save as Draft</Button>
          <Button>Save Invoice</Button>
        </CardFooter>
      </Card>

      {/* Live Preview Section */}
      <InvoicePreview 
        customerId={selectedCustomerId}
        invoiceNumber="INV-001"
        invoiceDate={invoiceDate}
        dueDate={dueDate}
        items={items}
        subtotal={subtotal}
        tax={totalGST}
        total={finalTotal}
      />
    </div>
  );
}
