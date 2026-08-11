"use client";

import { KPICard } from "@/components/dashboard/KPICard";
import { LineChartCard } from "@/components/dashboard/LineChartCard";
import { BarChartCard } from "@/components/dashboard/BarChartCard";
import { ThumbsUp, MessageCircle, Share, Heart } from "lucide-react";

const engagementData = [
  { name: "Mon", facebook: 400, instagram: 600, linkedin: 200, twitter: 300 },
  { name: "Tue", facebook: 300, instagram: 500, linkedin: 150, twitter: 250 },
  { name: "Wed", facebook: 500, instagram: 800, linkedin: 250, twitter: 400 },
  { name: "Thu", facebook: 450, instagram: 700, linkedin: 200, twitter: 350 },
  { name: "Fri", facebook: 600, instagram: 900, linkedin: 300, twitter: 500 },
  { name: "Sat", facebook: 700, instagram: 1100, linkedin: 100, twitter: 400 },
  { name: "Sun", facebook: 650, instagram: 1000, linkedin: 50, twitter: 300 },
];

const platformGrowth = [
  { name: "Facebook", growth: 1200 },
  { name: "Instagram", growth: 3500 },
  { name: "LinkedIn", growth: 800 },
  { name: "Twitter", growth: 1500 },
];

export default function SocialMediaPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Social Media Analytics</h1>
        <p className="text-muted-foreground">
          Track engagement, follower growth, and post performance across platforms.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Total Likes" value="12,450" trend={15.2} icon={<ThumbsUp className="h-4 w-4" />} />
        <KPICard title="Total Comments" value="3,290" trend={5.1} icon={<MessageCircle className="h-4 w-4" />} />
        <KPICard title="Total Shares" value="1,840" trend={-2.3} icon={<Share className="h-4 w-4" />} />
        <KPICard title="Total Engagement" value="17,580" trend={10.4} icon={<Heart className="h-4 w-4" />} />
      </div>

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
        <LineChartCard 
          title="Engagement Trends (Last 7 Days)"
          data={engagementData}
          lines={[
            { key: "instagram", color: "#e1306c", name: "Instagram" },
            { key: "facebook", color: "#1877f2", name: "Facebook" },
            { key: "twitter", color: "#1da1f2", name: "Twitter" },
            { key: "linkedin", color: "#0a66c2", name: "LinkedIn" },
          ]}
        />
        <BarChartCard 
          title="Follower Growth by Platform"
          data={platformGrowth}
          bars={[
            { key: "growth", color: "#3b82f6", name: "New Followers" },
          ]}
        />
      </div>
    </div>
  );
}
