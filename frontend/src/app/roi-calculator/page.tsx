"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Calculator } from "lucide-react";

export default function ROICalculatorPage() {
  const [budget, setBudget] = useState(1000);
  const [revenue, setRevenue] = useState(2500);
  const [leads, setLeads] = useState(50);
  const [sales, setSales] = useState(10);

  const roi = ((revenue - budget) / budget) * 100;
  const profit = revenue - budget;
  const cpl = leads > 0 ? budget / leads : 0;
  const cps = sales > 0 ? budget / sales : 0;
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">ROI Calculator</h1>
        <p className="text-muted-foreground">
          Forecast and calculate the return on investment for your marketing campaigns.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Input Metrics</CardTitle>
            <CardDescription>Enter your campaign budget and expected results.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Campaign Budget ($)</label>
              <Input type="number" value={budget} onChange={(e) => setBudget(Number(e.target.value))} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Expected Revenue ($)</label>
              <Input type="number" value={revenue} onChange={(e) => setRevenue(Number(e.target.value))} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Number of Leads generated</label>
              <Input type="number" value={leads} onChange={(e) => setLeads(Number(e.target.value))} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Number of Sales (Conversions)</label>
              <Input type="number" value={sales} onChange={(e) => setSales(Number(e.target.value))} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-primary" />
              Calculated Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="text-sm text-muted-foreground">Return on Investment (ROI)</p>
              <p className={`text-4xl font-bold ${roi >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {roi.toFixed(2)}%
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Net Profit</p>
                <p className="text-xl font-semibold">${profit.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Profit Margin</p>
                <p className="text-xl font-semibold">{margin.toFixed(2)}%</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cost Per Lead (CPL)</p>
                <p className="text-xl font-semibold">${cpl.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cost Per Sale (CPA)</p>
                <p className="text-xl font-semibold">${cps.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
