"use client";

import { KPICard } from "@/components/dashboard/KPICard";
import { UserPlus, CheckCircle, Clock, AlertTriangle } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const leadsData = [
  { id: 1, name: "David Kim", email: "david@example.com", company: "TechCorp", source: "Website", status: "New", score: 85 },
  { id: 2, name: "Sarah Connor", email: "sarah@skynet.com", company: "CyberDyne", source: "Referral", status: "Contacted", score: 95 },
  { id: 3, name: "James Smith", email: "james@smith.com", company: "Smith Co", source: "LinkedIn", status: "Qualified", score: 70 },
  { id: 4, name: "Lisa Wang", email: "lisa@wang.com", company: "Wang LLC", source: "Google Ads", status: "Lost", score: 30 },
  { id: 5, name: "Tom Brown", email: "tom@brown.com", company: "Brown Inc", source: "Facebook Ads", status: "Converted", score: 100 },
];

export default function LeadsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Lead Management</h1>
        <p className="text-muted-foreground">
          Track and manage your incoming leads, their scores, and statuses.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Total Leads (30d)" value="452" icon={<UserPlus className="h-4 w-4" />} />
        <KPICard title="Qualified Leads" value="128" icon={<CheckCircle className="h-4 w-4" />} />
        <KPICard title="Pending Contact" value="45" icon={<Clock className="h-4 w-4" />} />
        <KPICard title="Lost Leads" value="24" icon={<AlertTriangle className="h-4 w-4" />} />
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Lead Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leadsData.map((lead) => (
              <TableRow key={lead.id}>
                <TableCell className="font-medium">{lead.name}</TableCell>
                <TableCell>{lead.email}</TableCell>
                <TableCell>{lead.company}</TableCell>
                <TableCell>{lead.source}</TableCell>
                <TableCell>
                  <Badge variant={
                    lead.status === 'Converted' ? 'default' : 
                    lead.status === 'Qualified' ? 'secondary' : 
                    lead.status === 'Lost' ? 'destructive' : 'outline'
                  }>
                    {lead.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-bold">
                  <span className={lead.score >= 80 ? 'text-green-500' : lead.score >= 50 ? 'text-yellow-500' : 'text-red-500'}>
                    {lead.score}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
