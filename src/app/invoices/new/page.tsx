import { InvoiceForm } from "../../../components/invoices/InvoiceForm";

export default function CreateInvoicePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Create Invoice</h1>
      </div>
      <div className="w-full">
        <InvoiceForm />
      </div>
    </div>
  );
}
