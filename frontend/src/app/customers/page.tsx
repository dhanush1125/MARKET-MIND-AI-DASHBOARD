"use client";

import { KPICard } from "@/components/dashboard/KPICard";
import { Users, UserPlus, CreditCard, Award } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const customerData = [
  { id: 1, name: "Alice Johnson", country: "USA", ltv: 1250, segment: "VIP", lastPurchase: "2 days ago" },
  { id: 2, name: "Mark Spencer", country: "UK", ltv: 450, segment: "Returning", lastPurchase: "1 week ago" },
  { id: 3, name: "Emma Davis", country: "Canada", ltv: 120, segment: "New", lastPurchase: "Yesterday" },
  { id: 4, name: "Lucas Silva", country: "Brazil", ltv: 850, segment: "Loyal", lastPurchase: "3 days ago" },
  { id: 5, name: "Sophia Chen", country: "Singapore", ltv: 3100, segment: "VIP", lastPurchase: "Today" },
];

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Customer Analytics</h1>
        <p className="text-muted-foreground">
          Analyze customer demographics, lifetime value, and behavior.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Total Customers" value="8,492" icon={<Users className="h-4 w-4" />} />
        <KPICard title="New Customers (30d)" value="342" icon={<UserPlus className="h-4 w-4" />} />
        <KPICard title="Avg. Lifetime Value" value="$450" icon={<CreditCard className="h-4 w-4" />} />
        <KPICard title="Customer Retention" value="78%" icon={<Award className="h-4 w-4" />} />
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer Name</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>Lifetime Value (LTV)</TableHead>
              <TableHead>Segment</TableHead>
              <TableHead>Last Purchase</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customerData.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell className="font-medium">{customer.name}</TableCell>
                <TableCell>{customer.country}</TableCell>
                <TableCell>${customer.ltv.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={customer.segment === 'VIP' ? 'default' : 'secondary'}>
                    {customer.segment}
                  </Badge>
                </TableCell>
                <TableCell>{customer.lastPurchase}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
