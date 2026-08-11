"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, FileSpreadsheet, Presentation } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Report Generation</h1>
        <p className="text-muted-foreground">
          Generate, schedule, and export comprehensive marketing reports.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-red-500" /> Executive PDF Report
            </CardTitle>
            <CardDescription>Comprehensive overview with charts, KPIs, and AI insights.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full flex items-center gap-2">
              <Download className="h-4 w-4" /> Generate PDF
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5 text-green-600" /> Data Export (CSV/Excel)
            </CardTitle>
            <CardDescription>Raw data export for leads, campaigns, and customer metrics.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full flex items-center gap-2">
              <Download className="h-4 w-4" /> Export CSV
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Presentation className="h-5 w-5 text-orange-500" /> Presentation Deck
            </CardTitle>
            <CardDescription>Auto-generated PowerPoint slides for stakeholder meetings.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full flex items-center gap-2">
              <Download className="h-4 w-4" /> Generate PPTX
            </Button>
          </CardContent>
        </Card>
      </div>
      
      <div className="rounded-md border bg-card mt-8">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold">Recent Reports</h2>
        </div>
        <div className="p-4 text-center text-muted-foreground">
          No recent reports found. Generate one above.
        </div>
      </div>
    </div>
  );
}
