"use client";

import { KPICard } from "@/components/dashboard/KPICard";
import { Search, Link as LinkIcon, AlertCircle, Zap } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const keywordData = [
  { id: 1, keyword: "digital marketing agency", volume: 14500, position: 3, diff: "+2", difficulty: "High" },
  { id: 2, keyword: "seo services", volume: 22000, position: 8, diff: "-1", difficulty: "High" },
  { id: 3, keyword: "social media management", volume: 18000, position: 2, diff: "0", difficulty: "Medium" },
  { id: 4, keyword: "content marketing strategy", volume: 8500, position: 1, diff: "+4", difficulty: "Medium" },
  { id: 5, keyword: "PPC consultant", volume: 4200, position: 12, diff: "+1", difficulty: "Low" },
];

export default function SEODashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">SEO Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor search rankings, backlinks, and technical SEO health.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Domain Authority" value="54" icon={<Search className="h-4 w-4" />} />
        <KPICard title="Total Backlinks" value="12,450" icon={<LinkIcon className="h-4 w-4" />} />
        <KPICard title="Technical Issues" value="3" icon={<AlertCircle className="h-4 w-4 text-red-500" />} />
        <KPICard title="Page Speed Score" value="92/100" icon={<Zap className="h-4 w-4 text-green-500" />} />
      </div>

      <div className="rounded-md border bg-card">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold">Top Keyword Rankings</h2>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Keyword</TableHead>
              <TableHead>Search Volume</TableHead>
              <TableHead>Position</TableHead>
              <TableHead>Change</TableHead>
              <TableHead>Difficulty</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {keywordData.map((kw) => (
              <TableRow key={kw.id}>
                <TableCell className="font-medium">{kw.keyword}</TableCell>
                <TableCell>{kw.volume.toLocaleString()}</TableCell>
                <TableCell>#{kw.position}</TableCell>
                <TableCell className={kw.diff.startsWith('+') ? 'text-green-500 font-medium' : kw.diff.startsWith('-') ? 'text-red-500 font-medium' : ''}>
                  {kw.diff}
                </TableCell>
                <TableCell>
                  <Badge variant={kw.difficulty === 'High' ? 'destructive' : kw.difficulty === 'Medium' ? 'secondary' : 'outline'}>
                    {kw.difficulty}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
