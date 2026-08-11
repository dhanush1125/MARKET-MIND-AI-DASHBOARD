"use client";

import { KPICard } from "@/components/dashboard/KPICard";
import { LineChartCard } from "@/components/dashboard/LineChartCard";
import { PieChartCard } from "@/components/dashboard/PieChartCard";
import { Globe, Users, Clock, ArrowRight } from "lucide-react";

const monthlyTraffic = [
  { name: "Week 1", visitors: 12000, organic: 8000, direct: 4000 },
  { name: "Week 2", visitors: 15000, organic: 9500, direct: 5500 },
  { name: "Week 3", visitors: 18000, organic: 11000, direct: 7000 },
  { name: "Week 4", visitors: 22000, organic: 14000, direct: 8000 },
];

const browserData = [
  { name: "Chrome", value: 65 },
  { name: "Safari", value: 20 },
  { name: "Firefox", value: 10 },
  { name: "Edge", value: 5 },
];

const deviceData = [
  { name: "Mobile", value: 55 },
  { name: "Desktop", value: 40 },
  { name: "Tablet", value: 5 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Website Analytics</h1>
        <p className="text-muted-foreground">
          Detailed breakdown of your website traffic and user behavior.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Total Visitors (30d)" value="67,000" trend={8.2} icon={<Users className="h-4 w-4" />} />
        <KPICard title="Unique Sessions" value="45,231" trend={5.4} icon={<Globe className="h-4 w-4" />} />
        <KPICard title="Avg. Session Time" value="2m 45s" trend={-1.2} icon={<Clock className="h-4 w-4" />} />
        <KPICard title="Bounce Rate" value="42.3%" trend={-3.4} icon={<ArrowRight className="h-4 w-4" />} />
      </div>

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <LineChartCard 
            title="Monthly Traffic Overview"
            data={monthlyTraffic}
            lines={[
              { key: "visitors", color: "#3b82f6", name: "Total Visitors" },
              { key: "organic", color: "#10b981", name: "Organic Search" },
              { key: "direct", color: "#8b5cf6", name: "Direct Traffic" },
            ]}
          />
        </div>
        <div className="lg:col-span-1 space-y-4">
          <PieChartCard title="Device Breakdown" data={deviceData} />
          <PieChartCard title="Browser Usage" data={browserData} />
        </div>
      </div>
    </div>
  );
}
