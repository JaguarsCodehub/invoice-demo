import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, FileText, Clock, CheckCircle } from "lucide-react";
import { invoices } from "@/data/invoices";

export function StatsCards() {
  const totalInvoices = invoices.length;
  const totalRevenue = invoices
    .filter((inv) => inv.status === "Paid")
    .reduce((acc, curr) => acc + curr.amount, 0);
  const pendingAmount = invoices
    .filter((inv) => inv.status === "Pending" || inv.status === "Overdue")
    .reduce((acc, curr) => acc + curr.amount, 0);
  const paidCount = invoices.filter((inv) => inv.status === "Paid").length;

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      description: "+20.1% from last month",
      color: "text-blue-600",
    },
    {
      title: "Total Invoices",
      value: totalInvoices.toString(),
      icon: FileText,
      description: "+180 since last hour",
      color: "text-purple-600",
    },
    {
      title: "Pending Amount",
      value: `₹${pendingAmount.toLocaleString()}`,
      icon: Clock,
      description: "12 invoices pending",
      color: "text-orange-600",
    },
    {
      title: "Paid Invoices",
      value: paidCount.toString(),
      icon: CheckCircle,
      description: "+19% from last month",
      color: "text-green-600",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index} className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              {stat.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
