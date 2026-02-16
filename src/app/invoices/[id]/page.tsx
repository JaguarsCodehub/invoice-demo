import { InvoiceDetail } from "@/components/invoices/InvoiceDetail";

interface PageProps {
  params: {
    id: string;
  };
}

export default async function InvoiceViewPage({ params }: PageProps) {
  // await params in Next.js 15+ if needed, but for safe access let's assume it's available or await it
  const { id } = await Promise.resolve(params); 

  return (
    <div className="py-6">
      <InvoiceDetail id={id} />
    </div>
  );
}
