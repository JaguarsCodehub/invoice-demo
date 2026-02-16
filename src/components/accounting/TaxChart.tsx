"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", GST: 4000, TDS: 2400 },
  { name: "Feb", GST: 3000, TDS: 1398 },
  { name: "Mar", GST: 2000, TDS: 9800 },
  { name: "Apr", GST: 2780, TDS: 3908 },
  { name: "May", GST: 1890, TDS: 4800 },
  { name: "Jun", GST: 2390, TDS: 3800 },
];

export function TaxChart() {
  return (
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle>Tax Collection Summary</CardTitle>
      </CardHeader>
      <CardContent className="pl-2">
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
              />
              <Legend />
              <Bar dataKey="GST" fill="#2563eb" radius={[4, 4, 0, 0]} />
              <Bar dataKey="TDS" fill="#dc2626" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
