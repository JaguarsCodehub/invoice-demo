import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownLeft, Building2, Landmark } from "lucide-react";

export function AccountingStats() {
  const stats = [
    {
      title: "Total Receivable",
      value: "₹5,400.00",
      icon: ArrowDownLeft,
      color: "text-blue-600",
    },
    {
      title: "Total Collected",
      value: "₹24,500.00",
      icon: ArrowUpRight,
      color: "text-green-600",
    },
    {
      title: "GST Payable",
      value: "₹3,150.00",
      icon: Building2,
      color: "text-purple-600",
    },
    {
      title: "TDS Deducted",
      value: "₹1,250.00",
      icon: Landmark,
      color: "text-orange-600",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
