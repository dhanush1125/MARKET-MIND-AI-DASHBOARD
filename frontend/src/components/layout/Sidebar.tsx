"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGlobal } from "@/context/GlobalContext";
import { 
  LayoutDashboard, 
  BarChart3, 
  Share2, 
  Megaphone, 
  Calculator, 
  Users, 
  Contact, 
  Search, 
  Sparkles, 
  FileText,
  Globe, 
  Settings 
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Dashboard", href: "/", icon: LayoutDashboard },
  { title: "Website Analytics", href: "/analytics", icon: BarChart3 },
  { title: "Social Media", href: "/social", icon: Share2 },
  { title: "Campaigns", href: "/campaigns", icon: Megaphone },
  { title: "ROI Calculator", href: "/roi-calculator", icon: Calculator },
  { title: "Customers", href: "/customers", icon: Users },
  { title: "Leads", href: "/leads", icon: Contact },
  { title: "SEO Dashboard", href: "/seo", icon: Search },
  { title: "Website Analyzer", href: "/analyzer", icon: Globe },
  { title: "AI Insights", href: "/ai-insights", icon: Sparkles },
  { title: "Reports", href: "/reports", icon: FileText },
  { title: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { activeAnalysis, setActiveAnalysis } = useGlobal();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-background pt-16 transition-transform flex flex-col sm:translate-x-0">
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="mb-6 px-3 py-2 text-xl font-bold text-primary flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-1 rounded-md">
            <Sparkles size={20} />
          </div>
          MarketMind AI
        </div>
        <ul className="space-y-2 font-medium">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/");
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center rounded-lg p-2 transition-colors",
                    isActive 
                      ? "bg-primary text-primary-foreground" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="ml-3">{item.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      
      {/* Active Profile Status */}
      {activeAnalysis && (
        <div className="p-4 border-t bg-muted/30">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Active Profile</p>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-primary/20 text-primary rounded-md flex items-center justify-center font-bold">
              {activeAnalysis.company_name?.substring(0, 1)}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="font-semibold text-sm truncate">{activeAnalysis.company_name}</p>
              <p className="text-xs text-muted-foreground truncate">{activeAnalysis.industry}</p>
            </div>
          </div>
          <button 
            onClick={() => setActiveAnalysis(null)}
            className="w-full mt-3 text-xs text-muted-foreground hover:text-foreground transition-colors text-left"
          >
            Clear Active Profile
          </button>
        </div>
      )}
    </aside>
  );
}
