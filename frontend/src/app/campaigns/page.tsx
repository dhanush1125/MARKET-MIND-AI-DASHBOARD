"use client";

import { KPICard } from "@/components/dashboard/KPICard";
import { Target, TrendingUp, DollarSign, Activity } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const campaignData = [
  { id: 1, name: "Summer Sale 2026", platform: "Facebook", status: "Active", budget: 5000, spent: 2300, roi: 245 },
  { id: 2, name: "B2B Lead Gen", platform: "LinkedIn", status: "Active", budget: 3000, spent: 2800, roi: 120 },
  { id: 3, name: "Brand Awareness", platform: "Instagram", status: "Paused", budget: 2000, spent: 2000, roi: 85 },
  { id: 4, name: "Retargeting Q3", platform: "Google Ads", status: "Active", budget: 10000, spent: 4500, roi: 310 },
  { id: 5, name: "Email Newsletter", platform: "Mailchimp", status: "Completed", budget: 500, spent: 500, roi: 450 },
];

export default function CampaignsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Campaign Performance</h1>
        <p className="text-muted-foreground">
          Monitor your advertising campaigns, budgets, and ROI across all channels.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Total Campaigns" value="24" icon={<Target className="h-4 w-4" />} />
        <KPICard title="Active Campaigns" value="12" icon={<Activity className="h-4 w-4" />} />
        <KPICard title="Total Ad Spend" value="$12,100" icon={<DollarSign className="h-4 w-4" />} />
        <KPICard title="Average ROI" value="242%" icon={<TrendingUp className="h-4 w-4" />} />
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign Name</TableHead>
              <TableHead>Platform</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead>Spent</TableHead>
              <TableHead className="text-right">ROI</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {campaignData.map((campaign) => (
              <TableRow key={campaign.id}>
                <TableCell className="font-medium">{campaign.name}</TableCell>
                <TableCell>{campaign.platform}</TableCell>
                <TableCell>
                  <Badge variant={campaign.status === 'Active' ? 'default' : campaign.status === 'Paused' ? 'secondary' : 'outline'}>
                    {campaign.status}
                  </Badge>
                </TableCell>
                <TableCell>${campaign.budget.toLocaleString()}</TableCell>
                <TableCell>${campaign.spent.toLocaleString()}</TableCell>
                <TableCell className="text-right font-bold text-green-500">
                  {campaign.roi}%
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
