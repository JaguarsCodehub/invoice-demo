import { StatsCards } from "@/components/dashboard/StatsCards";
import { RecentInvoices } from "@/components/dashboard/RecentInvoices";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { InvoiceStatusChart } from "@/components/dashboard/InvoiceStatusChart";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      
      {/* Top Stats */}
      <StatsCards />

      {/* Charts Section */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
            <RevenueChart />
        </div>
        <div className="col-span-3">
            <InvoiceStatusChart />
        </div>
      </div>

      {/* Recent Invoices */}
      <div className="mt-2">
        <Card>
            <CardHeader>
                <CardTitle>Recent Invoices</CardTitle>
            </CardHeader>
            <CardContent>
                <RecentInvoices />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
