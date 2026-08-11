"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Globe, Loader2, ArrowRight, Clock, Building2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function AnalyzerPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    // Fetch history
    fetch("http://localhost:8000/api/analyzer/history")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setHistory(data);
      })
      .catch(err => console.error("Failed to fetch history:", err));
  }, []);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    
    try {
      const res = await fetch("http://localhost:8000/api/analyzer/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: query.trim() })
      });
      
      if (!res.ok) throw new Error(await res.text());
      
      const data = await res.json();
      
      // Navigate to results page with the ID
      router.push(`/analyzer/results?id=${data.id}`);
    } catch (err) {
      console.error(err);
      alert("Analysis failed. Make sure your backend is running and Gemini API key is configured.");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">AI Website & Company Marketing Analyzer</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Instantly generate a comprehensive marketing audit, SEO analysis, and competitor report for any company or website.
        </p>
      </div>

      <Card className="border-2 border-primary/20 bg-card/50 backdrop-blur-sm shadow-xl">
        <CardContent className="pt-6">
          <form onSubmit={handleAnalyze} className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Enter a Website URL (e.g., https://nike.com) or Company Name (e.g., Nike)" 
                className="pl-10 h-12 text-lg"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                disabled={loading}
              />
            </div>
            <Button type="submit" size="lg" className="h-12 px-8" disabled={loading || !query.trim()}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" /> Analyze
                </>
              )}
            </Button>
          </form>
          {loading && (
            <div className="mt-4 text-sm text-center text-muted-foreground animate-pulse flex items-center justify-center gap-2">
              <Globe className="h-4 w-4" /> AI is scanning the web, extracting marketing data, and generating insights. This may take up to 60 seconds...
            </div>
          )}
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <Clock className="h-5 w-5" /> Recent Analyses
        </h3>
        
        {history.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Building2 className="h-12 w-12 mb-4 opacity-20" />
              <p>No analyses yet. Enter a company name or URL above to get started.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {history.map((item) => (
              <Card key={item.id} className="hover:border-primary/50 transition-colors cursor-pointer" onClick={() => router.push(`/analyzer/results?id=${item.id}`)}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex justify-between items-start">
                    <span className="truncate pr-2">{item.company_name}</span>
                    <Badge variant="secondary" className="shrink-0 text-xs text-muted-foreground bg-muted/50">
                      {new Date(item.created_at).toLocaleDateString()}
                    </Badge>
                  </CardTitle>
                  <CardDescription className="truncate">
                    {item.website_url || "No URL provided"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="w-full justify-between mt-2" size="sm">
                    View Report <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Sparkles(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
  );
}
