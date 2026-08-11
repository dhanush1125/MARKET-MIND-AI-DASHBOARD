"use client";

import React, { useEffect, useState, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useGlobal } from "@/context/GlobalContext";
import generatePDF, { usePDF, Resolution, Margin } from "react-to-pdf";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, Download, Globe, Server, CheckCircle2, 
  AlertTriangle, XCircle, Users, Target, Activity, 
  TrendingUp, BarChart, FileText
} from "lucide-react";
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area
} from "recharts";

export default function AnalyzerResultsPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const router = useRouter();
  
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const { setActiveAnalysis } = useGlobal();

  useEffect(() => {
    if (!id) return;
    
    fetch(`http://localhost:8000/api/analyzer/history/${id}`)
      .then(res => res.json())
      .then(data => {
        try {
          const parsed = JSON.parse(data.analysis_data);
          setReport({ ...data, parsedData: parsed });
          setActiveAnalysis(parsed); // Save to global context
        } catch (e) {
          console.error("Failed to parse analysis data", e);
        }
      })
      .finally(() => setLoading(false));
  }, [id, setActiveAnalysis]);

  const { toPDF, targetRef } = usePDF({
    filename: `${report?.parsedData?.company_name || 'MarketMind'}_Analysis.pdf`,
    page: { margin: Margin.MEDIUM }
  });

  if (loading) {
    return <div className="flex h-[50vh] items-center justify-center text-muted-foreground animate-pulse">Loading report...</div>;
  }

  if (!report || !report.parsedData) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl font-bold">Report not found</h2>
        <Button onClick={() => router.push("/analyzer")} className="mt-4">Go Back</Button>
      </div>
    );
  }

  const data = report.parsedData;
  const scores = data.performance_scores || {};
  const ai = data.ai_insights || {};
  const swot = data.swot || {};
  
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-500";
    if (score >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header Actions */}
      <div className="flex justify-between items-center mb-4">
        <Button variant="ghost" onClick={() => router.push("/analyzer")} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Analyzer
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => toPDF()} className="gap-2 bg-primary/10 hover:bg-primary/20 border-primary/20"><FileText className="h-4 w-4" /> Export PDF</Button>
        </div>
      </div>
      
      {/* Target container for PDF Export */}
      <div ref={targetRef} className="space-y-8 bg-background p-4 rounded-xl">
      {/* Hero Overview */}
      <Card className="border-t-4 border-t-primary overflow-hidden bg-card/80 backdrop-blur-md">
        <div className="p-8 md:flex gap-8 items-center">
          <div className="h-32 w-32 bg-muted rounded-xl flex items-center justify-center shrink-0 shadow-inner overflow-hidden mb-6 md:mb-0 text-muted-foreground text-4xl font-bold uppercase">
             {data.company_name?.substring(0,2)}
          </div>
          <div className="flex-1 space-y-4">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">{data.company_name}</h1>
              <div className="flex items-center gap-2 text-muted-foreground mt-2">
                <Globe className="h-4 w-4" /> 
                <a href={data.website_url} target="_blank" rel="noreferrer" className="hover:underline">{data.website_url}</a>
                <span className="mx-2">•</span>
                <Badge variant="secondary">{data.industry}</Badge>
              </div>
            </div>
            <p className="text-lg leading-relaxed">{data.description}</p>
          </div>
          <div className="text-center md:border-l pl-8 shrink-0">
            <div className={`text-6xl font-black ${getScoreColor(ai.overall_health_score || 0)}`}>
              {ai.overall_health_score || "--"}
            </div>
            <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mt-2">Overall Health</div>
          </div>
        </div>
      </Card>

      {/* AI Insights Executive Summary */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="pt-6">
          <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" /> AI Executive Summary
          </h3>
          <p className="leading-relaxed whitespace-pre-wrap">{ai.executive_summary}</p>
        </CardContent>
      </Card>

      {/* Main Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Tech Stack */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Server className="h-5 w-5" /> Technology Stack</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">CMS</p>
                <p className="font-semibold">{data.tech_stack?.cms || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Frontend</p>
                <p className="font-semibold">{data.tech_stack?.frontend || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Backend</p>
                <p className="font-semibold">{data.tech_stack?.backend || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Hosting</p>
                <p className="font-semibold">{data.tech_stack?.hosting || "N/A"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Scores */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Activity className="h-5 w-5" /> Performance Scores</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(scores).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center">
                <span className="capitalize">{key.replace("_", " ")}</span>
                <Badge variant={Number(value) >= 90 ? "default" : Number(value) >= 50 ? "secondary" : "destructive"}>
                  {Number(value)} / 100
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Audience & Products */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5" /> Audience & Products</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-semibold mb-1">Target Audience</p>
              <p className="text-sm text-muted-foreground">{data.target_audience}</p>
            </div>
            <div>
              <p className="text-sm font-semibold mb-1">Products / Services</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {data.products_services?.map((p: string, i: number) => (
                  <Badge key={i} variant="outline">{p}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* SWOT Analysis Grid */}
      <div>
        <h2 className="text-2xl font-bold mb-4">SWOT Analysis</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-green-500">Strengths</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {swot.strengths?.map((s: string, i: number) => <li key={i} className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-green-500 mt-0.5" />{s}</li>)}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-yellow-500">Weaknesses</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {swot.weaknesses?.map((w: string, i: number) => <li key={i} className="flex gap-2"><AlertTriangle className="h-4 w-4 shrink-0 text-yellow-500 mt-0.5" />{w}</li>)}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-blue-500">Opportunities</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {swot.opportunities?.map((o: string, i: number) => <li key={i} className="flex gap-2"><Target className="h-4 w-4 shrink-0 text-blue-500 mt-0.5" />{o}</li>)}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-red-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-red-500">Threats</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {swot.threats?.map((t: string, i: number) => <li key={i} className="flex gap-2"><XCircle className="h-4 w-4 shrink-0 text-red-500 mt-0.5" />{t}</li>)}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Competitor Analysis Chart */}
      {data.competitors && data.competitors.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BarChart className="h-5 w-5" /> Competitor Benchmarking</CardTitle>
            <CardDescription>Estimated metrics comparison against top identified competitors.</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart
                data={[{ name: data.company_name, ...data.performance_scores, seo_score: data.seo_analysis?.domain_authority }, ...data.competitors]}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }} />
                <Legend />
                <Bar dataKey="seo_score" fill="hsl(var(--primary))" name="SEO Score" radius={[4, 4, 0, 0]} />
                <Bar dataKey="marketing_score" fill="hsl(var(--chart-2))" name="Marketing Score" radius={[4, 4, 0, 0]} />
              </RechartsBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Financials & Profit Chart */}
      {data.financials && data.financials.yearly_data && data.financials.yearly_data.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><TrendingUp className="h-5 w-5" /> Estimated Yearly Revenue & Profit</CardTitle>
            <CardDescription>Financial estimates ({data.financials.currency_unit || "USD"}) over time.</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data.financials.yearly_data}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }} />
                <Legend />
                <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorRevenue)" name="Revenue" />
                <Area type="monotone" dataKey="profit" stroke="#10b981" fillOpacity={1} fill="url(#colorProfit)" name="Profit" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Predictions & Growth */}
      <Card className="border-dashed bg-muted/30">
        <CardHeader>
          <CardTitle>AI Predictions & Growth Potential</CardTitle>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-lg text-green-500 mb-2">Traffic Growth</h4>
            <p className="text-muted-foreground">{data.predictions?.potential_traffic_growth}</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg text-primary mb-2">Revenue Potential</h4>
            <p className="text-muted-foreground">{data.predictions?.revenue_growth_potential}</p>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
}
