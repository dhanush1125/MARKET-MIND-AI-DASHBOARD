"use client";

import { useEffect, useState } from "react";
import { KPICard } from "@/components/dashboard/KPICard";
import { LineChartCard } from "@/components/dashboard/LineChartCard";
import { BarChartCard } from "@/components/dashboard/BarChartCard";
import { PieChartCard } from "@/components/dashboard/PieChartCard";
import { Users, MousePointerClick, DollarSign, Activity, Target, Building2, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useGlobal } from "@/context/GlobalContext";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const trafficData = [
  { name: "Mon", visitors: 4000, sessions: 2400 },
  { name: "Tue", visitors: 3000, sessions: 1398 },
  { name: "Wed", visitors: 2000, sessions: 9800 },
  { name: "Thu", visitors: 2780, sessions: 3908 },
  { name: "Fri", visitors: 1890, sessions: 4800 },
  { name: "Sat", visitors: 2390, sessions: 3800 },
  { name: "Sun", visitors: 3490, sessions: 4300 },
];

const revenueData = [
  { name: "Jan", revenue: 4000, budget: 2400 },
  { name: "Feb", revenue: 3000, budget: 1398 },
  { name: "Mar", revenue: 2000, budget: 9800 },
  { name: "Apr", revenue: 2780, budget: 3908 },
  { name: "May", revenue: 1890, budget: 4800 },
  { name: "Jun", revenue: 2390, budget: 3800 },
];

const sourceData = [
  { name: "Organic Search", value: 400 },
  { name: "Direct", value: 300 },
  { name: "Social Media", value: 300 },
  { name: "Paid Ads", value: 200 },
];

export default function Dashboard() {
  const { activeAnalysis } = useGlobal();
  const [activeUsers, setActiveUsers] = useState(24593);
  const [liveConversions, setLiveConversions] = useState(12);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8000/ws/dashboard");
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      // We simulate adding the live updates to the total count for the demo
      setActiveUsers(prev => prev + data.active_users);
      setLiveConversions(prev => prev + data.live_conversions);
    };

    return () => {
      ws.close();
    };
  }, []);

  if (!activeAnalysis) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] space-y-6">
        <div className="bg-primary/10 p-6 rounded-full">
          <Building2 className="h-16 w-16 text-primary" />
        </div>
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Welcome to MarketMind AI</h1>
          <p className="text-muted-foreground text-lg max-w-md">
            To view personalized dashboard metrics, please start by analyzing a company or website.
          </p>
        </div>
        <Link href="/analyzer">
          <Button size="lg" className="gap-2 text-lg h-12 px-8">
            Go to AI Analyzer <ExternalLink className="h-5 w-5" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard overview for {activeAnalysis.company_name}</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's the live marketing status for {activeAnalysis.company_name}.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Filters can go here */}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard 
          title="Total Visitors" 
          value={activeUsers.toLocaleString()} 

          trend={12.5} 
          icon={<Users className="h-4 w-4 text-primary" />} 
        />
        <KPICard 
          title="Conversion Rate" 
          value="4.3%" 
          trend={1.2} 
          icon={<MousePointerClick className="h-4 w-4 text-primary" />} 
        />
        <KPICard 
          title="Total Revenue" 
          value="$124,592" 
          trend={15.3} 
          icon={<DollarSign className="h-4 w-4 text-primary" />} 
        />
        <KPICard 
          title="Live Conversions" 
          value={liveConversions.toString()} 

          trend={-2.4} 
          icon={<Target className="h-4 w-4 text-primary" />} 
        />
      </div>

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <LineChartCard 
            title="Website Traffic (Last 7 Days)"
            data={trafficData}
            lines={[
              { key: "visitors", color: "#3b82f6", name: "Visitors" },
              { key: "sessions", color: "#10b981", name: "Sessions" }
            ]}
          />
        </div>
        <div className="lg:col-span-3">
          <PieChartCard 
            title="Traffic Sources"
            data={sourceData}
          />
        </div>
      </div>

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
         <BarChartCard 
            title="Revenue vs Budget"
            data={revenueData}
            bars={[
              { key: "revenue", color: "#8b5cf6", name: "Revenue" },
              { key: "budget", color: "#f43f5e", name: "Budget" }
            ]}
          />
          {/* Adding a placeholder for recent AI insights or quick leads */}
          <div className="rounded-xl border bg-card text-card-foreground shadow">
            <div className="flex flex-col space-y-1.5 p-6">
              <h3 className="font-semibold leading-none tracking-tight">AI Executive Summary</h3>
            </div>
            <div className="p-6 pt-0 space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-primary/20 p-2 rounded-full">
                  <Activity className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">AI Insights for {activeAnalysis.company_name}</p>
                  <p className="text-sm text-muted-foreground">{activeAnalysis.ai_insights?.executive_summary?.substring(0, 100)}...</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/20 p-2 rounded-full">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Top Competitor</p>
                  <p className="text-sm text-muted-foreground">Monitor {activeAnalysis.competitors?.[0]?.name} closely. Their SEO score is {activeAnalysis.competitors?.[0]?.seo_score}.</p>
                </div>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
}
