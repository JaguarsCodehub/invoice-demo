import { AccountingStats } from "@/components/accounting/AccountingStats";
import { TaxChart } from "@/components/accounting/TaxChart";
import { TransactionsTable } from "@/components/accounting/TransactionsTable";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AccountingPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold tracking-tight">Accounting Overview</h1>
      
      <AccountingStats />

      <TaxChart />

      <Card>
        <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
            <TransactionsTable />
        </CardContent>
      </Card>
    </div>
  );
}
